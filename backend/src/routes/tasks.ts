import express from 'express';
import { z } from 'zod';
import { PrismaClient, TaskStatus, Priority } from '@prisma/client';
import { createError } from '../middleware/errorHandler';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();
const prisma = new PrismaClient();

// Apply authentication to all routes
router.use(authenticateToken);

// Validation schemas
const createTaskSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().optional(),
  priority: z.nativeEnum(Priority).optional(),
  dueDate: z.string().datetime().optional(),
  teamId: z.string().optional(),
});

const updateTaskSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().optional(),
  status: z.nativeEnum(TaskStatus).optional(),
  priority: z.nativeEnum(Priority).optional(),
  dueDate: z.string().datetime().optional().nullable(),
});

// Get user's tasks
router.get('/', async (req, res, next) => {
  try {
    const { status, priority, teamId, page = '1', limit = '10' } = req.query;
    
    const pageNumber = parseInt(page as string);
    const limitNumber = parseInt(limit as string);
    const offset = (pageNumber - 1) * limitNumber;

    const where: any = {
      assigneeId: req.user!.id,
    };

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (teamId) where.teamId = teamId;

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        include: {
          team: {
            select: { id: true, name: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: offset,
        take: limitNumber,
      }),
      prisma.task.count({ where }),
    ]);

    res.json({
      success: true,
      data: {
        tasks,
        pagination: {
          page: pageNumber,
          limit: limitNumber,
          total,
          totalPages: Math.ceil(total / limitNumber),
        },
      },
    });
  } catch (error) {
    next(error);
  }
});

// Get task by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await prisma.task.findUnique({
      where: { id },
      include: {
        assignee: {
          select: { id: true, username: true, firstName: true, lastName: true },
        },
        team: {
          select: { id: true, name: true },
        },
      },
    });

    if (!task) {
      throw createError('Task not found', 404);
    }

    // Check if user has access to this task
    if (task.assigneeId !== req.user!.id) {
      // Check if user is a member of the team
      if (task.teamId) {
        const teamMember = await prisma.teamMember.findFirst({
          where: {
            userId: req.user!.id,
            teamId: task.teamId,
          },
        });

        if (!teamMember) {
          throw createError('Access denied', 403);
        }
      } else {
        throw createError('Access denied', 403);
      }
    }

    res.json({
      success: true,
      data: { task },
    });
  } catch (error) {
    next(error);
  }
});

// Create task
router.post('/', async (req, res, next) => {
  try {
    const validatedData = createTaskSchema.parse(req.body);

    // If teamId is provided, verify user is a member
    if (validatedData.teamId) {
      const teamMember = await prisma.teamMember.findFirst({
        where: {
          userId: req.user!.id,
          teamId: validatedData.teamId,
        },
      });

      if (!teamMember) {
        throw createError('You are not a member of this team', 403);
      }
    }

    const task = await prisma.task.create({
      data: {
        ...validatedData,
        assigneeId: req.user!.id,
        dueDate: validatedData.dueDate ? new Date(validatedData.dueDate) : null,
      },
      include: {
        team: {
          select: { id: true, name: true },
        },
      },
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: { task },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(createError('Invalid input data', 400));
    } else {
      next(error);
    }
  }
});

// Update task
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = updateTaskSchema.parse(req.body);

    // Check if task exists and user has permission
    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      throw createError('Task not found', 404);
    }

    if (existingTask.assigneeId !== req.user!.id) {
      throw createError('Access denied', 403);
    }

    const task = await prisma.task.update({
      where: { id },
      data: {
        ...validatedData,
        dueDate: validatedData.dueDate === null ? null : 
                validatedData.dueDate ? new Date(validatedData.dueDate) : undefined,
      },
      include: {
        team: {
          select: { id: true, name: true },
        },
      },
    });

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: { task },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(createError('Invalid input data', 400));
    } else {
      next(error);
    }
  }
});

// Delete task
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      throw createError('Task not found', 404);
    }

    if (existingTask.assigneeId !== req.user!.id) {
      throw createError('Access denied', 403);
    }

    await prisma.task.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export { router as taskRoutes };