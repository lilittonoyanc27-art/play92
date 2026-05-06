/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Lesson, ExerciseType } from './types';

export const PREPOSITIONS_LESSON: Lesson = {
  id: 'preposiciones-lugar',
  title: 'Տեղի Նախդիրներ',
  description: 'Սովորիր տեղի նախդիրները և մրցիր:',
  progress: 0,
  exercises: [
    { id: 'p1', type: ExerciseType.MULTIPLE_CHOICE, question: 'Վրա / Վերևում', options: ['Sobre', 'Debajo de', 'Al lado de'], answer: 'Sobre' },
    { id: 'p2', type: ExerciseType.MULTIPLE_CHOICE, question: 'Տակ / Ներքևում', options: ['Debajo de', 'Encima de', 'Entre'], answer: 'Debajo de' },
    { id: 'p3', type: ExerciseType.MULTIPLE_CHOICE, question: 'Մեջ / Վրա (անշարժ)', options: ['En', 'A', 'De'], answer: 'En' },
    { id: 'p4', type: ExerciseType.MULTIPLE_CHOICE, question: 'Դեպի (նպատակակետ)', options: ['A', 'De', 'En'], answer: 'A' },
    { id: 'p5', type: ExerciseType.MULTIPLE_CHOICE, question: '-ից (ծագում)', options: ['De', 'A', 'En'], answer: 'De' },
    { id: 'p6', type: ExerciseType.MULTIPLE_CHOICE, question: 'Առջևում', options: ['Delante de', 'Detrás de', 'Cerca de'], answer: 'Delante de' },
    { id: 'p7', type: ExerciseType.MULTIPLE_CHOICE, question: 'Հետևում', options: ['Detrás de', 'Delante de', 'Al lado de'], answer: 'Detrás de' },
    { id: 'p8', type: ExerciseType.MULTIPLE_CHOICE, question: 'Կողքին', options: ['Al lado de', 'Cerca de', 'Entre'], answer: 'Al lado de' },
    { id: 'p9', type: ExerciseType.MULTIPLE_CHOICE, question: 'Մոտ (նույն տարածքում)', options: ['Cerca de', 'Lejos de', 'Alrededor'], answer: 'Cerca de' },
    { id: 'p10', type: ExerciseType.MULTIPLE_CHOICE, question: 'Միջև / Արանքում', options: ['Entre', 'Sobre', 'A lo largo'], answer: 'Entre' },
    { id: 'p11', type: ExerciseType.MULTIPLE_CHOICE, question: 'Շուրջը', options: ['Alrededor', 'A lo largo', 'Debajo de'], answer: 'Alrededor' },
    { id: 'p12', type: ExerciseType.MULTIPLE_CHOICE, question: 'Երկայնքով', options: ['A lo largo', 'Alrededor', 'Delante de'], answer: 'A lo largo' },
    { id: 'p13', type: ExerciseType.MULTIPLE_CHOICE, question: 'Encima de', options: ['Վրա', 'Տակ', 'Մոտ'], answer: 'Վրա' },
    { id: 'p14', type: ExerciseType.MULTIPLE_CHOICE, question: 'Debajo de', options: ['Տակ', 'Վրա', 'Հետևում'], answer: 'Տակ' },
    { id: 'p15', type: ExerciseType.MULTIPLE_CHOICE, question: 'Entre', options: ['Միջև', 'Կողքին', 'Շուրջը'], answer: 'Միջև' },
    { id: 'p16', type: ExerciseType.MULTIPLE_CHOICE, question: 'Cerca de', options: ['Մոտ', 'Հեռու', 'Առջևում'], answer: 'Մոտ' },
    { id: 'p17', type: ExerciseType.MULTIPLE_CHOICE, question: 'Detrás de', options: ['Հետևում', 'Առջևում', 'Մեջ'], answer: 'Հետևում' },
    { id: 'p18', type: ExerciseType.MULTIPLE_CHOICE, question: 'Delante de', options: ['Առջևում', 'Հետևում', 'Կողքին'], answer: 'Առջևում' },
    { id: 'p19', type: ExerciseType.MULTIPLE_CHOICE, question: 'Al lado de', options: ['Կողքին', 'Միջև', 'Վրա'], answer: 'Կողքին' },
    { id: 'p20', type: ExerciseType.MULTIPLE_CHOICE, question: 'Alrededor', options: ['Շուրջը', 'Միջև', 'Տակ'], answer: 'Շուրջը' },
  ]
};
