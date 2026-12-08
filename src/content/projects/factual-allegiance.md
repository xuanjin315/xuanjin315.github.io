---
title: Factuality in language models
description: How does a model answer when a passage contradicts what it learned during training?
importance: 1
category: research
---

I study how language models weigh evidence in a prompt against knowledge acquired during training. I trace how that competition unfolds across Transformer layers and test which internal changes can alter a model’s answer.

- **Cross-layer dynamics.** I follow the information contributed by attention and feed-forward layers as it passes through the rest of the model.
- **Activation steering.** I test whether changing an activation at a single site can shift an answer towards contextual evidence without retraining.
- **Evaluation across models.** I compare which signals predict an answer with which interventions can change it.

I’ll link the code and benchmarks here when they are public.
