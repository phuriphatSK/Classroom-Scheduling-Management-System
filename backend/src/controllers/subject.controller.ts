import { Request, Response, NextFunction } from 'express'
import Papa from 'papaparse'

import { prisma } from '../lib/prisma'

// [เพิ่ม] ใส่ try/catch + NextFunction ทุก handler เพื่อส่ง error ไป errorHandler
export const getSubjects = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await prisma.subject.findMany({
      include: {
        instructors: {
          include: {
            instructor: true,
          },
        },
      },

      orderBy: {
        startTime: 'asc',
      },
    })

    res.json(data)
  } catch (error) {
    next(error)
  }
}

export const createSubject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      subjectKey,
      subjectCode,
      subjectName,
      section,
      room,
      dayOfWeek,
      startTime,
      endTime,
      instructors,
    } = req.body

    const subject = await prisma.subject.create({
      data: {
        subjectKey,
        subjectCode,
        subjectName,
        section,
        room,
        dayOfWeek,
        startTime,
        endTime,

        instructors: {
          create: instructors.map((name: string) => ({
            instructor: {
              connectOrCreate: {
                where: { name },
                create: { name },
              },
            },
          })),
        },
      },
    })

    res.status(201).json(subject)
  } catch (error) {
    next(error)
  }
}

export const updateSubject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as string

    const {
      subjectKey,
      subjectCode,
      subjectName,
      section,
      room,
      dayOfWeek,
      startTime,
      endTime,
      instructors,
    } = req.body

    await prisma.subjectInstructor.deleteMany({
      where: {
        subjectId: id,
      },
    })

    const updated = await prisma.subject.update({
      where: { id },

      data: {
        subjectKey,
        subjectCode,
        subjectName,
        section,
        room,
        dayOfWeek,
        startTime,
        endTime,

        instructors: {
          create: instructors.map((name: string) => ({
            instructor: {
              connectOrCreate: {
                where: { name },
                create: { name },
              },
            },
          })),
        },
      },
    })

    res.json(updated)
  } catch (error) {
    next(error)
  }
}

export const deleteSubject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id as string

    await prisma.subject.delete({
      where: { id },
    })

    res.json({ message: 'Deleted' })
  } catch (error) {
    next(error)
  }
}

export const importCSV = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const file = req.file

    if (!file) {
      return res.status(400).json({
        message: 'No file uploaded',
      })
    }

    const csvText = file.buffer.toString('utf-8')

    const parsed = Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
    })

    // [เพิ่ม] ใช้ transaction เพื่อให้ rollback ได้หาก import บางแถวผิดพลาด
    await prisma.$transaction(
      (parsed.data as any[]).map((row) => {
        const instructors = row.instructors
          .split('|')
          .map((item: string) => item.trim())

        return prisma.subject.create({
          data: {
            subjectKey: row.subject_key,
            subjectCode: row.subject_code,
            subjectName: row.subject_name,
            section: row.section,
            room: row.room,
            dayOfWeek: row.day,
            startTime: row.start_time,
            endTime: row.end_time,

            instructors: {
              create: instructors.map((name: string) => ({
                instructor: {
                  connectOrCreate: {
                    where: { name },
                    create: { name },
                  },
                },
              })),
            },
          },
        })
      })
    )

    res.json({
      message: 'Import success',
      count: (parsed.data as any[]).length,
    })
  } catch (error) {
    next(error)
  }
}