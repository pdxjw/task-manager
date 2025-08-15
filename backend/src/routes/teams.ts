import express from 'express';
import { z } from 'zod';
import { PrismaClient, Role } from '@prisma/client';
import { createError } from '../middleware/errorHandler';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();
const prisma = new PrismaClient();

// Apply authentication to all routes
router.use(authenticateToken);

const createTeamSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().optional(),
});

// Get user's teams
router.get('/', async (req, res, next) => {
  try {
    const teams = await prisma.team.findMany({
      where: {
        members: {
          some: {
            userId: req.user!.id,
          },
        },
      },
      include: {
        creator: {
          select: { id: true, username: true, firstName: true, lastName: true },
        },
        members: {
          include: {
            user: {
              select: { id: true, username: true, firstName: true, lastName: true },
            },
          },
        },
        _count: {
          select: { tasks: true },
        },
      },
    });

    res.json({
      success: true,
      data: { teams },
    });
  } catch (error) {
    next(error);
  }
});

// Create team
router.post('/', async (req, res, next) => {
  try {
    const validatedData = createTeamSchema.parse(req.body);

    const team = await prisma.team.create({
      data: {
        ...validatedData,
        creatorId: req.user!.id,
        members: {
          create: {
            userId: req.user!.id,
            role: Role.ADMIN,
          },
        },
      },
      include: {
        creator: {
          select: { id: true, username: true, firstName: true, lastName: true },
        },
        members: {
          include: {
            user: {
              select: { id: true, username: true, firstName: true, lastName: true },
            },
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      message: 'Team created successfully',
      data: { team },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      next(createError('Invalid input data', 400));
    } else {
      next(error);
    }
  }
});

export { router as teamRoutes };