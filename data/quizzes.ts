import { Quiz } from '../types';
import { quiz1 } from './quiz1';
import { quiz2 } from './quiz2';
import { quiz3 } from './quiz3';
import { quiz4 } from './quiz4';
import { quiz5 } from './quiz5';

// Not: Cevap anahtarı metinde sağlanmadığı için varsayılan olarak 'opt-a' işaretlenmiştir.
// Gerçek kullanımda cevapların kontrol edilmesi gerekir.

export const quizzes: Quiz[] = [
  quiz1,
  quiz2,
  quiz3,
  quiz4,
  quiz5
];