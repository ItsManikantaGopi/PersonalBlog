import type { Track } from "./types";

import {
  agents,
  contextEngineering,
  contextWindows,
  evals,
  inferenceCost,
  rag,
  samplingAndDecoding,
  tokens,
  toolCalling,
  vectorSearch,
} from "./ai-engineering";
import {
  backpropIsChainRule,
  chainRule,
  curvature,
  derivatives,
  fundamentalTheorem,
  gradientDescent,
  gradients,
  integrals,
  partialDerivatives,
  taylorSeries,
} from "./calculus";
import {
  activations,
  attention,
  backpropagation,
  convolutions,
  embeddings,
  forwardPass,
  layers,
  normalization,
  optimizers,
  sequences,
  theNeuron,
  transformers,
} from "./deep-learning";
import { linearCombinations, vectors } from "./linear-algebra-a";
import { linearIndependence, linearTransformations } from "./linear-algebra-b";
import { determinant, inverse, matrixMultiplication } from "./linear-algebra-c";
import { changeOfBasis, dotProduct, nonsquareMatrices, rankAndNullSpace } from "./linear-algebra-d";
import { eigenvectors, networksAsMatrices, symmetricMatrices } from "./linear-algebra-e";
import {
  clustering,
  dataSplits,
  decisionTrees,
  gradientDescentPractice,
  linearRegression,
  logisticRegression,
  lossFunctions,
  metrics,
  overfitting,
  pca,
  regularization,
  supervisedLearning,
} from "./machine-learning";
import {
  batching,
  experimentTracking,
  monitoring,
  onDevice,
  pipelines,
  quantization,
  serving,
  versioning,
} from "./mlops";
import {
  bayes,
  conditional,
  crossEntropy,
  distributions,
  expectation,
  maximumLikelihood,
  randomVariables,
  sampling,
} from "./probability";

export * from "./types";

export const tracks: Track[] = [
  {
    id: "mathematics",
    title: "Mathematics",
    blurb: "The ground floor. Nothing above this makes sense without it.",
    status: "ready",
    chapters: [
      {
        id: "linear-algebra",
        title: "Linear Algebra",
        lessons: [
          vectors,
          linearCombinations,
          linearIndependence,
          linearTransformations,
          matrixMultiplication,
          determinant,
          inverse,
          rankAndNullSpace,
          nonsquareMatrices,
          dotProduct,
          changeOfBasis,
          eigenvectors,
          symmetricMatrices,
          networksAsMatrices,
        ],
      },
      {
        id: "calculus",
        title: "Calculus",
        lessons: [
          derivatives,
          chainRule,
          partialDerivatives,
          gradients,
          gradientDescent,
          curvature,
          integrals,
          fundamentalTheorem,
          taylorSeries,
          backpropIsChainRule,
        ],
      },
      {
        id: "probability",
        title: "Probability & Statistics",
        lessons: [
          randomVariables,
          distributions,
          expectation,
          conditional,
          bayes,
          maximumLikelihood,
          crossEntropy,
          sampling,
        ],
      },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    blurb: "Fitting functions to data, and the ways it goes wrong.",
    status: "ready",
    chapters: [
      {
        id: "ml-core",
        title: "Core Ideas",
        lessons: [
          supervisedLearning,
          linearRegression,
          lossFunctions,
          gradientDescentPractice,
          logisticRegression,
          overfitting,
          regularization,
          dataSplits,
          metrics,
          decisionTrees,
          clustering,
          pca,
        ],
      },
    ],
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    blurb: "Stacking differentiable parts until something useful falls out.",
    status: "ready",
    chapters: [
      {
        id: "dl-core",
        title: "Networks",
        lessons: [
          theNeuron,
          layers,
          activations,
          forwardPass,
          backpropagation,
          optimizers,
          normalization,
          convolutions,
          sequences,
          embeddings,
          attention,
          transformers,
        ],
      },
    ],
  },
  {
    id: "ai-engineering",
    title: "AI Engineering",
    blurb: "Building on models you did not train.",
    status: "ready",
    chapters: [
      {
        id: "aie-core",
        title: "Working with Models",
        lessons: [
          tokens,
          samplingAndDecoding,
          contextWindows,
          vectorSearch,
          rag,
          contextEngineering,
          toolCalling,
          agents,
          evals,
          inferenceCost,
        ],
      },
    ],
  },
  {
    id: "mlops",
    title: "MLOps",
    blurb: "Getting a model into production and keeping it honest.",
    status: "ready",
    chapters: [
      {
        id: "mlops-core",
        title: "Operations",
        lessons: [
          experimentTracking,
          versioning,
          pipelines,
          serving,
          batching,
          monitoring,
          quantization,
          onDevice,
        ],
      },
    ],
  },
];

/** Every lesson, in course order — used for next/previous links. */
export const allLessons = tracks.flatMap((t) => t.chapters.flatMap((c) => c.lessons));

export const lessonById = new Map(allLessons.map((l) => [l.id, l]));

export const readyCount = allLessons.filter((l) => !l.draft).length;
