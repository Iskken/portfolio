// All site content lives here. Pages and components only render it.

export const site = {
  name: "Iskender Imanaliev",
  role: "ML engineer · Quantization & edge AI",
  /** The one line used everywhere: LinkedIn, GitHub and search results */
  oneLiner: "ML engineer making neural networks small enough to run on robots and chips",
  url: "https://www.imanaliev.dev",
  description:
    "Iskender Imanaliev is an ML engineer making neural networks small enough to run on robots and chips. Quantization, TinyML and edge AI. 3× research award winner.",
  cvUrl: "/cv.pdf",
  email: "iimanaliev312@gmail.com",
  github: "https://github.com/Iskken",
  linkedin: "https://www.linkedin.com/in/iskender-imanaliev/",
};

export const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Blog", href: "/blog" },
  { label: "Work with me", href: "/work-with-me" },
  { label: "Contact", href: "/#contact" },
];

export const newsletter = {
  /** From buttondown.com. The signup form stays hidden while this is empty. */
  buttondownUsername: "iskender",
  title: "Get the next write-up by email",
  description: "One long post a month on quantization, TinyML and robots, with the numbers, including what did not work.",
  note: "You will get an email to confirm. Unsubscribe any time.",
};

export const blog = {
  title: "Blog",
  heading: "Notes on making models smaller",
  description: "Experiments in quantization, TinyML and robotics, with the numbers, including the ones that did not work.",
};

export const workWithMe = {
  title: "Work with me",
  heading: "Talks, workshops and freelance edge ML",
  description: "I help people run neural networks on small hardware, by explaining how it works or by building it with them.",
  offers: [
    {
      title: "Talks",
      description: "For meetups, conferences and university groups, based on experiments I ran myself.",
      topics: [
        "Why a model that fits on a GPU does not fit on a chip",
        "What 2-bit quantization taught us about the straight-through estimator",
      ],
    },
    {
      title: "Workshops",
      description: "Hands-on sessions for students and engineering teams, with code to take home.",
      topics: ["Fixed-point quantization from scratch", "Post-training quantization and quantization-aware training in PyTorch"],
    },
    {
      title: "Freelance edge ML",
      description: "Small, well-defined projects for teams that need a model to be smaller or cheaper to run.",
      topics: ["Finding how few bits your model needs", "Quantization-aware training when rounding costs too much accuracy"],
    },
  ],
  contact: "Send me the topic or problem, your timeline, and the hardware if there is any.",
};

export const now = [
  "Turning my quantization paper and thesis into a publication",
  "Putting a quantized model on my ESP32 robot arm",
  "RAG compliance checks at Digital Energy AI",
];

export const about =
  "I make neural networks small enough to run on robots and chips. My BSc thesis studies post-training quantization in fixed-point networks, and my paper on quantization-aware training won 3rd Prize at the ELTE TDK in December 2026, my third research award. I study Computer Engineering at BME (Budapest University of Technology and Economics) on a Stipendium Hungaricum scholarship, with a 4.48/5.00 GPA (top 10% of the programme), graduating in February 2027, and work as an AI Engineering Intern at Digital Energy AI. Next, an MSc in embedded systems, to take compressed models onto real hardware.";

export type Figure = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** "medium"/"small" for figures drawn with large fonts (e.g. paper figures) */
  size?: "medium" | "small";
};

export type Table = {
  caption: string;
  columns: string[];
  rows: string[][];
};

export type Chapter = {
  title: string;
  body: string[];
  figures?: Figure[];
  table?: Table;
  /** "grid" lays small figures out two per row */
  figureLayout?: "grid";
  /** A left-to-right flow, drawn as a pipeline diagram */
  steps?: { label: string; detail: string }[];
  /** Short labels shown as chips, e.g. a list of topics */
  chips?: string[];
  /** A custom diagram component rendered in the chapter */
  diagram?: "lead-lag";
  takeaway: string;
};

export type CaseStudy = {
  slug: string;
  kind: string;
  title: string;
  shortTitle: string;
  summary: string; // one line for cards
  result: string; // the headline outcome
  role: string;
  timeline: string;
  stack: string[];
  links: { label: string; href: string }[];
  /** Papers and theses that came out of the project */
  publications?: { title: string; venue: string }[];
  problem: string;
  keyNumbers: { value: string; label: string }[];
  /** Large figure under the page header */
  hero?: Figure;
  /** Interactive demo shown after the problem statement */
  demo?: "fixed-point";
  /** Story-style case study: numbered steps, each with its own figure */
  chapters?: Chapter[];
  /** Simple case study: approach list and a results gallery */
  approach?: string[];
  figures?: Figure[];
  learned: string[];
  next?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "quantization",
    kind: "Research · Paper, 3rd Prize ELTE TDK 2026 · BSc thesis",
    title: "Adapting neural networks to quantized computations",
    shortTitle: "Fixed-point quantization",
    summary:
      "Where quantization error comes from, from linear regression to ResNet-20, and which training methods remove it. The basis of my BSc thesis and a TDK paper that won 3rd Prize at ELTE in 2026.",
    result:
      "3rd Prize, Computer Science Section, ELTE Faculty of Informatics TDK 2026, for the paper \"Quantization-Aware Training with a Piecewise-Linear Staircase Nonlinearity\". Per-tensor fixed-point formats match floating-point accuracy at 7 bits, against 10 to 12 bits for one global format. Trained with a clip-aware STE, a single global 4-bit format reaches 99.08% on MNIST, the accuracy of the floating-point model.",
    role: "Researcher with a research partner, supervised by Dániel Hadházi (BME)",
    timeline: "March 2026 – present",
    stack: ["Python", "PyTorch", "NumPy", "scikit-learn"],
    links: [{ label: "Code on GitHub", href: "https://github.com/Iskken/fixed-point-quantization-nn" }],
    publications: [
      {
        title: "Quantization-Aware Training with a Piecewise-Linear Staircase Nonlinearity",
        venue: "TDK paper, with A. Maksatbek uulu · 3rd Prize, Computer Science Section, ELTE IK Autumn 2026 TDK",
      },
      {
        title: "Post-training quantization in resource efficient neural networks",
        venue: "BSc thesis, BME, December 2026 · supervisor: Dániel Hadházi",
      },
    ],
    problem:
      "Many embedded chips have no floating-point unit, so a model has to run in fixed-point arithmetic: every weight and activation is stored as an integer with a fixed number of bits after the binary point. Rounding onto that coarse grid costs accuracy, and training directly on the grid can stall. The project measures where the error arises at each step, from linear regression to MLPs and CNNs, and which adaptation removes it.",
    keyNumbers: [
      { value: "7 bits", label: "per-tensor formats match float accuracy, against 10–12 for one global format" },
      { value: "99.08%", label: "MNIST accuracy in one global 4-bit format, trained with a clip-aware STE" },
      { value: "+2.92 pts", label: "SVHN at 3 bits, fine-tuning on quantized instead of float activations" },
    ],
    hero: {
      src: "/work/quantization/sine-quantization.png",
      size: "medium",
      width: 1400,
      height: 613,
      alt: "Left: a network's predictions for a sine wave with every tensor in 8 bits, shown for 2, 4, 6 and 8 fractional bits. Right: test error against fractional bits for 8, 16 and 32 total bits.",
      caption:
        "A one-hidden-layer network fitting a sine, with every tensor in 8 bits. With 2 fractional bits the output is a coarse staircase; with 6 or 8, the network's larger values no longer fit and clip. With 8 bits in total the error is lowest at 4 fractional bits; with 16 or 32 bits nothing clips.",
    },
    demo: "fixed-point",
    chapters: [
      {
        title: "Linear regression: where the error starts",
        body: [
          "Rounding the weights of a trained linear model adds an error that grows with the total variance of the inputs, not with the condition number of the data, contrary to the usual intuition that ill-conditioned problems are more sensitive.",
          "Training directly on the fixed-point grid has a different failure: when an update is smaller than half a quantization step, rounding cancels it and the weight never moves. Gradient scaling and error accumulation remove this deadlock, but leave the weights cycling between grid points.",
        ],
        figures: [
          {
            src: "/work/quantization/linreg-deadlock.png",
            size: "medium",
            width: 1366,
            height: 987,
            alt: "Four panels of training error over 500 epochs comparing float training with training on the fixed-point grid for two formats and two learning rates.",
            caption:
              "Gradient deadlock. At 8/4 with learning rate 0.01, the first update (0.0296) is smaller than half a step (0.0312), so training on the grid never moves from its starting error, while float training converges.",
          },
        ],
        takeaway: "Training on the grid stalls when updates are smaller than half a step.",
      },
      {
        title: "CNNs: one format does not fit every tensor",
        body: [
          "Two small CNNs, on MNIST and SVHN, reach 99.12% and 89.09% in floating point. Quantized in one shot, per-tensor minimum-error formats match that accuracy at 7 bits. The best single format for the whole network needs 10 bits on MNIST and 12 on SVHN.",
          "The reason is scale. Weights and activations of a trained CNN live on very different ranges, so one format either clips the deep activations or rounds small weights to zero. At 4 bits on MNIST, the best global format clips 89.96% of the logits and rounds 19 to 77% of each layer's weights to zero. Giving only the activations their own formats recovers almost all of the accuracy.",
        ],
        figures: [
          {
            src: "/work/quantization/bit-allocation.png",
            width: 2460,
            height: 897,
            alt: "Test error against total bits per value for MNIST and SVHN, comparing one global format with two kinds of per-layer formats.",
            caption:
              "One-shot quantization: test error against bits per value. Per-layer minimum-error formats (green) reach the float line at 6 to 7 bits; one global format (orange) needs 10 to 12.",
          },
          {
            src: "/work/quantization/tensor-formats.png",
            width: 2425,
            height: 858,
            alt: "Fractional bits each tensor needs to avoid clipping in an 8-bit format, for MNIST and SVHN: weights need 7 to 8, activations 1 to 5.",
            caption:
              "Fractional bits each tensor needs to avoid clipping in 8 bits. Weights want 7 to 8, activations as few as 1, so no single format serves them all.",
          },
        ],
        takeaway: "Per-tensor formats match float at 7 bits; one global format needs 10 to 12.",
      },
      {
        title: "Post-training fixes: quantize layer by layer",
        body: [
          "Instead of rounding everything at once, the network is quantized one layer at a time, and the layers that are still in floating point are fine-tuned to make up for the error. Two variants differ in what the remaining layers train on: floating-point activations, or the already quantized output of the earlier layers.",
          "Both beat one-shot quantization in every setting and every seed. Training on quantized activations is better in three of the four settings, most clearly on SVHN at 3 bits. This agrees with QDrop, which found the same effect during reconstruction; here it needs neither an STE nor a reconstruction objective.",
        ],
        figures: [
          {
            src: "/work/quantization/layerwise-schematic.png",
            size: "medium",
            width: 1364,
            height: 768,
            alt: "Diagram of a four-layer network at stage two of layer-wise quantization, for fine-tuning on floating-point activations and on quantized activations.",
            caption:
              "The two layer-wise strategies at stage 2 of a four-layer network. Orange layers are rounded and frozen; green layers are fine-tuned.",
          },
        ],
        table: {
          caption: "Test accuracy (%), per-tensor formats, mean over 8 seeds.",
          columns: ["Setting", "One-shot", "Float activations", "Quantized activations"],
          rows: [
            ["MNIST, 4 bits", "98.36", "98.91", "98.95"],
            ["MNIST, 3 bits", "94.51", "96.54", "97.19"],
            ["SVHN, 4 bits", "81.77", "83.75", "84.40"],
            ["SVHN, 3 bits", "65.12", "68.08", "71.00"],
          ],
        },
        takeaway: "Fine-tuning on quantized activations wins, by up to 2.92 points.",
      },
      {
        title: "Training with the quantizer in the loop",
        body: [
          "Quantization-aware training removes the need for per-tensor formats. With a clip-aware straight-through estimator (STE), the CNN reaches 99.08% on MNIST in one global 4-bit format, the same as floating point, and still 99.00% at 3 bits. On SVHN at 4 bits it reaches 85.96%, 4.07 points above one-shot quantization with per-tensor formats.",
          "How the STE treats clipped values decides whether training works at all: the constant-error STE, which keeps passing gradients to values that are clipped, collapsed in every seed. A differentiable staircase, which starts as the identity and sharpens toward rounding, never beat the hard STE when used in the forward pass. Used only as a surrogate gradient with a milder shape, it beat the STE by about 5% in test MSE at 8/4 on the synthetic regression MLP, but not at 6/4 or 6/3.",
        ],
        figures: [
          {
            src: "/work/quantization/staircase.png",
            size: "medium",
            width: 1400,
            height: 675,
            alt: "Left: the differentiable staircase function for several sharpness values approaching rounding. Right: the slope used in the backward pass for three gradient variants.",
            caption:
              "The differentiable staircase at 8/4. Left: the forward pass sharpens from the identity toward rounding as α grows. Right: the slope used in the backward pass for the exact, clamped and slope-1 variants.",
          },
        ],
        takeaway: "With a clip-aware STE, one 4-bit format reaches float accuracy on MNIST.",
      },
      {
        title: "ResNet-20 at 2 bits: smoother rounding does not help",
        body: [
          "The TDK paper scales the question up to ResNet-20 on CIFAR-10, with 2-bit weights and activations. The idea: replace hard rounding during training with a piecewise-linear staircase that starts smooth and sharpens toward rounding, so gradients are exact instead of the straight-through estimator's approximation. Both methods use the same quantizer and got the same tuning effort.",
          "The answer is a clear negative result. On fresh seeds the staircase reaches 83.28% test accuracy against 90.03% for the plain STE. The staircase fits the training images almost as well as the STE while it is in use (95.36%), but once the network is rounded for deployment it drops to 89.05%, against 97.14% for the STE: every later layer and BatchNorm statistic adapted to the smooth function, not to the rounding that actually runs. Element-wise gradient scaling (EWGS) and differentiable soft quantization (DSQ) did not beat the STE either. Re-estimating BatchNorm statistics with rounding before evaluation turned out to matter for every method.",
          "To isolate the effect, I built a layer-by-layer version: the 18 convolutions are quantized one after another, only the current layer uses the staircase, the earlier ones are frozen at exact rounding and the later ones train with the STE. I also ran all of the 2-bit experiments.",
        ],
        figures: [
          {
            src: "/work/quantization/ste-vs-staircase-2bit.png",
            size: "medium",
            width: 1480,
            height: 790,
            alt: "Accuracy over 120 epochs for ResNet-20 at 2 bits. Left, the STE: validation accuracy rises to 90.88%. Right, the staircase: training accuracy stays above 90% but validation accuracy with hard rounding ends at 79.34%.",
            caption:
              "Seed-0 tuning runs at 2 bits. Left, the STE reaches 90.88% validation accuracy. Right, the staircase fits the training data well with its smooth function (green, red), but with the hard rounding that is deployed (blue, orange) it ends at 79.34%.",
          },
          {
            src: "/work/quantization/layerwise-staircase.png",
            width: 2000,
            height: 448,
            alt: "Diagram of one stage of layer-by-layer training: earlier layers frozen at exact rounding, layer k trained with the staircase and its exact gradient, later layers trained with the STE.",
            caption:
              "Layer-by-layer staircase training, one stage. Grey layers are frozen at exact rounding, the orange layer uses the staircase with its exact gradient, blue layers train with the STE.",
          },
        ],
        takeaway: "At 2 bits the STE beats the exact staircase gradient, 90.03% to 83.28%.",
      },
    ],
    learned: [
      "Where the error comes from changes with the model: in linear regression it follows the input variance; in CNNs it follows the mismatch between tensor scales.",
      "How the STE treats clipped values decides whether quantization-aware training works at all.",
      "Normalization layers do not close the gap between global and per-tensor formats after training, but quantization-aware training does.",
    ],
    next:
      "Turn the paper and thesis into a publication, and measure the cost of per-tensor formats on real integer hardware, starting with the ESP32 robot arm.",
  },
  {
    slug: "glassboxml",
    kind: "Engineering · ML from scratch",
    title: "GlassBoxML",
    shortTitle: "GlassBoxML",
    summary:
      "Classic ML models written from scratch in NumPy, benchmarked against scikit-learn and shipped like production software.",
    result:
      "Eight classic ML models written from scratch in NumPy. On real data, every benchmarked model matches scikit-learn's accuracy to within one percentage point, and the project ships with 49 tests, a live web demo, Docker, CI on GitHub Actions and Jenkins, and Kubernetes manifests.",
    role: "Sole developer",
    timeline: "February – August 2026",
    stack: ["Python", "NumPy", "FastAPI", "Chart.js", "pytest", "Docker", "GitHub Actions", "Jenkins", "Kubernetes"],
    links: [{ label: "Code on GitHub", href: "https://github.com/Iskken/GlassBoxML" }],
    problem:
      "Calling a library teaches the API, not the model. GlassBoxML implements the math, gradients and splits by hand, checks the results against scikit-learn, and wraps everything in the pipeline a real ML service needs: tests, a container, CI and a cluster deployment.",
    keyNumbers: [
      { value: "8 models", label: "from linear regression to random forests and gradient boosting, no scikit-learn inside" },
      { value: "≤ 1 pt", label: "from scikit-learn's test accuracy on all four classifiers, on 6,497 real wines" },
      { value: "49 tests", label: "run by GitHub Actions on every push, before the Docker image is built" },
    ],
    hero: {
      src: "/work/glassboxml/webapp.png",
      width: 1600,
      height: 1526,
      size: "medium",
      alt: "The GlassBoxML web demo: an algorithm picker set to Decision Tree, inputs for samples, noise and max depth, and a scatter plot of two classes with 94% accuracy.",
      caption:
        "The interactive demo: pick an algorithm, set sample size, noise, learning rate or tree depth, and the FastAPI backend trains the from-scratch model and plots the result with Chart.js.",
    },
    chapters: [
      {
        title: "Eight models, written from the math up",
        body: [
          "Linear regression with closed-form and gradient-descent solvers and optional L1/L2 regularization; logistic regression trained by gradient descent; decision trees for classification (Gini impurity) and regression (variance reduction); k-nearest neighbours for both tasks with vectorized distances.",
          "On top of the trees: a random forest with bootstrapped samples, random feature subsets, out-of-bag accuracy and parallel training across processes, and gradient boosting that fits each tree to the residuals of the trees before it.",
        ],
        figureLayout: "grid",
        figures: [
          {
            src: "/work/glassboxml/decision-tree.png",
            width: 900,
            height: 675,
            alt: "Decision regions of a depth-4 decision tree separating two classes.",
            caption: "Decision tree, max depth 4: axis-aligned splits.",
          },
          {
            src: "/work/glassboxml/knn.png",
            width: 900,
            height: 675,
            alt: "Decision regions of a k-nearest-neighbours classifier separating two classes.",
            caption: "k-nearest neighbours: boundaries follow the data.",
          },
          {
            src: "/work/glassboxml/logistic-regression.png",
            width: 900,
            height: 675,
            alt: "Linear decision boundary of a logistic regression model between two classes.",
            caption: "Logistic regression: one linear boundary.",
          },
          {
            src: "/work/glassboxml/linear-regression.png",
            width: 900,
            height: 675,
            alt: "Linear regression line fitted through noisy data points.",
            caption: "Linear regression fitted by gradient descent.",
          },
        ],
        takeaway: "Every model is plain NumPy you can read top to bottom.",
      },
      {
        title: "Checked against scikit-learn",
        body: [
          "Each model was trained on the UCI wine quality data (6,497 wines) next to its scikit-learn counterpart, with the same 80/20 split and the same hyperparameters. Classifiers predict whether a wine scores 6 or higher; regressors predict the score itself.",
          "Accuracy matches: every classifier lands within one percentage point of scikit-learn, and linear regression gives the identical error. Training speed does not: the pure-Python split search makes the tree-based models about 100 times slower to fit than scikit-learn's compiled implementation.",
        ],
        table: {
          caption: "Test set, 1,300 wines. The random forest uses random bootstraps, so its result varies slightly between runs.",
          columns: ["Model", "Metric", "GlassBoxML", "scikit-learn", "Fit time (ours / sklearn)"],
          rows: [
            ["Decision tree, depth 8", "Accuracy", "75.6%", "75.5%", "3.3 s / 0.03 s"],
            ["Random forest, 50 trees", "Accuracy", "83.8%", "83.0%", "21 s / 0.14 s"],
            ["k-nearest neighbours, k = 5", "Accuracy", "74.2%", "74.2%", "no training step"],
            ["Logistic regression", "Accuracy", "73.5%", "73.5%", "0.47 s / 0.02 s"],
            ["Linear regression", "RMSE", "0.734", "0.734", "0.01 s / 0.01 s"],
            ["Gradient boosting, 50 trees", "RMSE", "0.682", "0.682", "37 s / 0.37 s"],
          ],
        },
        takeaway: "Same accuracy as scikit-learn; the trees are about 100× slower to train.",
      },
      {
        title: "Shipped like a service",
        body: [
          "The models sit behind a FastAPI app with a Chart.js front end, packaged as a Docker image. GitHub Actions runs the 49 tests on every push and pull request, then builds the image; a Jenkinsfile runs the same checks outside GitHub. Kubernetes manifests deploy the container to a local minikube cluster.",
        ],
        steps: [
          { label: "Push", detail: "Triggers GitHub Actions or Jenkins" },
          { label: "Test", detail: "49 pytest tests" },
          { label: "Build", detail: "Docker image" },
          { label: "Deploy", detail: "Kubernetes on minikube" },
        ],
        takeaway: "The path from tests to image to cluster works for any model.",
      },
    ],
    learned: [
      "Writing gradients and split criteria by hand makes the effect of regularization strength and tree depth concrete.",
      "Matching a reference implementation's accuracy is the easy half; matching its speed needs vectorized or compiled split search.",
      "The same path from tests to container image to cluster is reusable for deploying any model.",
    ],
    next: "Vectorize the tree split search to close the training-time gap with scikit-learn.",
  },
  {
    slug: "echoes-of-longevity",
    kind: "Research · NLP · TDK 2025",
    title: "Echoes of Longevity",
    shortTitle: "Echoes of Longevity",
    summary:
      "How healthy-ageing narratives move between science, news, Reddit and YouTube, 2010–2025: topic modelling, sentiment and emotion, and lead–lag analysis.",
    result:
      "1st Place and the Heller Farkas Foundation Special Award at the BME Scientific Students' Conference (TDK, 2025), and 2nd Place at the EELISA Student Scientific Conference (2026). Across about 171,000 documents, the study found that influence between platforms is selective and topic-dependent, and that every platform frames longevity optimistically.",
    role: "Team lead, team of three",
    timeline: "2025 – 2026",
    stack: ["Python", "BERTopic", "Transformers", "statsmodels", "spaCy", "pandas"],
    links: [{ label: "Code on GitHub", href: "https://github.com/Iskken/Echoes-of-Longevity-Research" }],
    problem:
      "Longevity and biohacking have moved from journals into news, YouTube and online communities, but little is known about how these ideas travel between those spaces or how their meaning shifts along the way. The study follows the same concepts across scientific publications, news media and social media from 2010 to 2025, and asks where topics start, how each platform frames them, and whether the COVID-19 pandemic changed the conversation for good.",
    keyNumbers: [
      { value: "171k", label: "documents from PubMed, news, Reddit and YouTube, 2010–2025" },
      { value: "17", label: "topics matched across all four platforms with BERTopic" },
      { value: "6", label: "lead–lag links that survived robustness checks, out of every topic–platform pair" },
    ],
    hero: {
      src: "/recognition-tdk.jpg",
      width: 1280,
      height: 960,
      size: "medium",
      alt: "The research team holding their award certificates at the TDK Scientific Conference, 2025.",
      caption: "1st Place and Heller Farkas Foundation Special Award, BME Scientific Students' Conference (TDK), 2025.",
    },
    chapters: [
      {
        title: "One corpus across four arenas",
        body: [
          "The same seven keywords (healthy aging, anti-aging, longevity, health rejuvenation, biohacking, nootropics, well aging) were used to collect texts from PubMed, the ProQuest Global Newsstream, three longevity subreddits and the YouTube Data API, giving about 171,000 documents before cleaning.",
          "BERTopic found topics on each platform separately. Topics were linked across platforms when their keywords overlapped, and the themes present on all four were consolidated into 17 core topics. PubMed and YouTube were then re-queried per topic so every platform had enough data for the comparisons.",
        ],
        steps: [
          { label: "Collect", detail: "PubMed 10k · News 72k · Reddit 73k · YouTube 16k" },
          { label: "Clean", detail: "Deduplicate, filter, lemmatize" },
          { label: "Model", detail: "BERTopic per platform" },
          { label: "Match", detail: "17 shared topics" },
        ],
        chips: [
          "Centenarians",
          "Senolytics",
          "Telomeres",
          "Rapamycin",
          "Metformin",
          "Dementia & Alzheimer's",
          "Exercise",
          "Diabetes & glycemic control",
          "Gut microbiome",
          "Epigenetics",
          "Mitochondria",
          "Sirtuins",
          "Autophagy",
          "Cardiovascular disease",
          "Obesity",
          "Cancer",
          "Nootropics",
        ],
        takeaway: "17 topics that every platform discusses, tracked weekly for 15 years.",
      },
      {
        title: "Who leads whom",
        body: [
          "For each topic and pair of platforms, a bivariate VAR Granger test asked whether weekly activity on one platform helps predict the other, with up to 12 weeks of lag. A link counted only if it was significant under both AIC- and BIC-selected models.",
          "Total coverage showed no lead–lag at all. Per topic, six links passed the filters, mostly flowing from expert to public platforms: bursts of papers on exercise and on mitochondria precede news coverage by about three months, and Reddit discussions of epigenetics precede YouTube explainers by one to two months. These are predictive signatures, not proof of causation.",
        ],
        diagram: "lead-lag",
        takeaway: "Influence is selective and topic-dependent, not a steady top-down flow.",
      },
      {
        title: "How each platform talks and feels",
        body: [
          "Vocabulary follows a mechanism-to-action gradient. PubMed keeps the mechanistic, clinical language; news turns findings into stories about people and outcomes; YouTube turns them into advice and routines; Reddit mixes technical terms with community protocols. YouTube and news are the most similar pair on almost every topic.",
          "Sentiment, scored with a RoBERTa model, is neutral to positive on every platform, and 27-class emotion detection converges on caring, curiosity and realization. On Reddit, curiosity grew from a small share in the early 2010s to the dominant emotion by 2024.",
        ],
        figures: [
          {
            src: "/work/echoes/lexical-similarity.png",
            width: 1262,
            height: 615,
            alt: "Heatmap of lexical similarity between each pair of platforms for each of the 17 topics; the YouTube–News row is the brightest.",
            caption:
              "Lexical similarity (1 − Jensen–Shannon divergence) for every platform pair and topic. YouTube and news share the most vocabulary; YouTube and Reddit diverge most on cardiovascular disease, obesity and centenarians.",
          },
          {
            src: "/work/echoes/reddit-emotions.png",
            size: "medium",
            width: 1246,
            height: 737,
            alt: "Stacked area chart of the share of top emotions in Reddit posts from 2010 to 2024, with curiosity growing to the largest share.",
            caption: "Share of each post's top emotion on Reddit, 2010–2024. Curiosity and caring replace early realization.",
          },
        ],
        takeaway: "Every platform frames longevity optimistically, each in its own register.",
      },
      {
        title: "What COVID-19 changed",
        body: [
          "Interrupted time series models tested whether each topic's share of attention stayed higher after the pandemic, across several model specifications. Reddit and YouTube showed the most lasting shifts, led by nootropics on both, and telomeres and rapamycin on YouTube. PubMed barely moved, as academic publishing changes slowly.",
          "Emotions shifted too: during 2020–2022, curiosity rose sharply in news and on Reddit, and after the pandemic it made up over 80% of top emotions in news coverage.",
        ],
        figures: [
          {
            src: "/work/echoes/lasting-shifts.png",
            width: 978,
            height: 973,
            size: "small",
            alt: "Heatmap of the fraction of model specifications in which each topic's post-pandemic shift was lasting, per platform; nootropics on Reddit and YouTube, and telomeres on YouTube, are highest.",
            caption:
              "Share of interrupted time series specifications in which a topic's post-COVID shift was classified as lasting. The participatory platforms carry most of the lasting change.",
          },
        ],
        takeaway: "Participatory platforms kept pandemic-era attention alive; science did not shift.",
      },
    ],
    learned: [
      "The findings fit together as what the paper calls a bio-optimistic mediatization loop: science, lifestyle media and online communities reinforce one another through optimistic, advice-oriented framing of longevity.",
      "Aggregate signals can hide everything: total coverage showed no lead–lag, while specific topics did.",
      "Requiring agreement between AIC- and BIC-selected models removed most apparent relationships, and the six that remained are easier to defend.",
      "Using the same sentiment and emotion models on every platform, with length weighting, is what makes the platforms comparable at all.",
    ],
    next: "The team is extending the study into a larger follow-up for publication in a scientific journal.",
  },
];

export const otherProjects = [
  {
    title: "Berkut, an AI-enabled robot arm",
    status: "In progress",
    description:
      "Built and programmed a robot arm with an ESP32, servos and 3D-printed parts. Next: running a quantized AI model on it, the first project that takes the quantization work onto real hardware.",
    href: "https://github.com/Iskken/berkut" as string | null,
  },
];

export type TimelineItem = {
  title: string;
  organization: string;
  dates: string | null;
  description: string;
};

export const experience: TimelineItem[] = [
  {
    title: "AI Engineering Intern",
    organization: "Digital Energy AI",
    dates: "Sep 2026 – Present",
    description:
      "Building a retrieval-augmented generation (RAG) system that fetches compliance regulations and checks them against the company's hazard library in its database.",
  },
  {
    title: "Data Science Research Intern",
    organization: "HSDS-Lab, BME",
    dates: "Jun 2025 – Present",
    description:
      "Designed and maintain Python ETL pipelines that use SQL to query and stage about 100k documents across 15 years of data for NLP and LLM-based text analysis, with automated validation, deduplication and transformation.",
  },
  {
    title: "Data Science Intern",
    organization: "FinKell",
    dates: "Jun – Aug 2025",
    description:
      "Built a Python backend with REST APIs for credit default risk prediction on about 40,000 loan records from 11 banks and micro-credit institutions: feature engineering, class-imbalance handling and probability calibration, SHAP to explain the key drivers, deployed with Docker on AWS.",
  },
];

export const education: TimelineItem = {
  title: "BSc in Computer Engineering (Software Engineering)",
  organization: "BME",
  dates: "Sep 2023 – Feb 2027",
  description:
    "GPA 4.48/5.00, top 10% of the programme. Full Stipendium Hungaricum government scholarship.",
};

export const awards = [
  {
    title: "3rd Prize, Computer Science Section",
    event: "ELTE Faculty of Informatics Students' Research Conference (TDK)",
    year: "2026",
    project: "Quantization-aware training",
    image: { src: "/recognition-elte-tdk.jpg", width: 910, height: 1287 },
  },
  {
    title: "1st Place & Heller Farkas Foundation Special Award",
    event: "BME Scientific Students' Conference (TDK)",
    year: "2025",
    project: "Echoes of Longevity",
    image: { src: "/recognition-tdk.jpg", width: 1280, height: 960 },
  },
  {
    title: "2nd Place",
    event: "EELISA Student Scientific Conference",
    year: "2026",
    project: "Echoes of Longevity",
    image: { src: "/recognition-eelisa.jpg", width: 960, height: 1280 },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getNextCaseStudy(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
