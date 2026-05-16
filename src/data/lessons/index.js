import variables from './01-variables.js'
import functions from './02-functions.js'
import arrays from './03-arrays.js'
import objects from './04-objects.js'
import conditions from './05-conditions.js'
import loops from './06-loops.js'
import async_ from './07-async.js'

export const chapters = [variables, functions, arrays, objects, conditions, loops, async_]

export const allLessons = chapters.flatMap(c => c.lessons)

export const XP_PER_LEVEL = allLessons.reduce((sum, l) => sum + (l.xpReward ?? 0), 0)
