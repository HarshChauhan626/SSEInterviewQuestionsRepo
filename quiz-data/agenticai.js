window.QUIZ_DATA = [
  // ─── AGENTIC AI (Q1–30) ────────────────────────────────
  {cat:"Agentic AI", q:"What defines an agentic AI system compared to a standard LLM chatbot?",
   opts:["It asks a person to approve each of its actions", "It plans and carries out several steps to reach a goal", "It reads only text, while a normal chatbot can also read images", "It uses a much larger language model than a chatbot"],
   ans:1, sol:"Agentic AI systems go beyond single-turn responses. They autonomously decompose goals, plan multi-step workflows, and use tools or APIs to execute those steps — behaving more like goal-driven software agents than reactive chatbots."},

  {cat:"Agentic AI", q:"Which cognitive architecture component is responsible for storing facts about the environment in an AI agent?",
   opts:["Perceiver","Planner","Memory","Executor"],
   ans:2, sol:"The Memory component stores environmental facts, past interactions, and contextual information. It can be short-term (in-context window) or long-term (external databases), enabling the agent to reason with historical knowledge."},

  {cat:"Agentic AI", q:"What is the ReAct framework in agentic AI?",
   opts:["A protocol that lets agents talk in real time", "A neural network that reacts faster than a transformer", "A loop in which the model reasons, acts and reasons again", "A way of training agents with rewards and penalties"],
   ans:2, sol:"ReAct (Reasoning + Acting) interleaves chain-of-thought reasoning traces with action execution. The agent thinks about what to do, takes an action (e.g., search), observes the result, and repeats — improving grounding and reducing hallucination."},

  {cat:"Agentic AI", q:"In a multi-agent system, what is an 'orchestrator' agent?",
   opts:["One that stops the others when they break a rule", "One that only looks up documents for the others", "One that fine-tunes the base model for all of the other agents", "One that splits the work and gives it to other agents"],
   ans:3, sol:"An orchestrator (or planner) agent manages the overall workflow. It decomposes the high-level goal into subtasks, delegates them to specialized sub-agents (e.g., a code agent, a search agent), and synthesizes results into a final answer."},

  {cat:"Agentic AI", q:"What is 'tool use' in the context of LLM agents?",
   opts:["The model runs Python inside its own weights", "The model fills in a template that you wrote", "The model searches its own training data for the missing facts", "The model asks your code to call an API or function"],
   ans:3, sol:"Tool use allows LLMs to interact with external systems — executing Python code, querying databases, calling REST APIs, searching the web, or reading files. This dramatically extends what agents can do beyond pure language generation."},

  {cat:"Agentic AI", q:"What problem does 'grounding' address in agentic AI systems?",
   opts:["Making the model small enough to run it on a normal phone", "Tying the output to facts that can be checked", "Making the model answer in fewer seconds", "Making the interface easier to understand"],
   ans:1, sol:"Grounding ensures agent outputs are anchored to real, verifiable data rather than hallucinated content. Techniques include RAG (retrieval-augmented generation), tool calls to authoritative APIs, and fact-checking loops."},

  {cat:"Agentic AI", q:"Which of the following best describes 'self-reflection' in agentic AI?",
   opts:["The agent judges its own output and improves it", "The agent asks the user to rate its last answer", "The agent writes a short summary of its prompt", "The agent trains itself again on new data"],
   ans:0, sol:"Self-reflection (used in frameworks like Reflexion) lets an agent critique its own outputs, identify mistakes, and iteratively refine responses. This improves accuracy without requiring additional training."},

  {cat:"Agentic AI", q:"What is the 'plan-and-execute' agent pattern?",
   opts:["One step writes a task list, another works through it", "One search algorithm finds the shortest list of tasks", "One model plans while a second one plans something else", "One plan is made and run once, without any changes"],
   ans:0, sol:"Plan-and-execute separates concerns: a planning LLM call creates a structured task list, then an execution loop carries out each step using tools. This is more robust for long-horizon tasks than pure ReAct loops."},

  {cat:"Agentic AI", q:"What is the primary risk of giving an AI agent too many permissions?",
   opts:["It fills its context window much sooner", "It forgets the instructions of the user", "It can do harmful things that nobody intended", "It needs more time for each single answer"],
   ans:2, sol:"Over-permissioned agents can accidentally (or via adversarial prompt injection) delete data, exfiltrate information, make unauthorized API calls, or cause irreversible real-world effects. Least-privilege design is a critical safety principle."},

  {cat:"Agentic AI", q:"What is 'prompt injection' in the context of agentic AI?",
   opts:["Retrieved documents that are added to the prompt", "Examples in the prompt that show the model what a good answer looks like", "Automatic tuning of a prompt with training data", "Hidden instructions in outside content that steer the agent"],
   ans:3, sol:"Prompt injection occurs when an agent retrieves or processes external content (web pages, documents, emails) containing hidden instructions that override its original directives, potentially causing it to perform unauthorized actions."},

  {cat:"Agentic AI", q:"In LLM-based agents, what does 'function calling' enable?",
   opts:["The model calls itself again and again until its answer is good enough", "The model returns a structured call that your app executes", "The model writes any code it likes and runs it at once", "The model sends the question on to a larger model"],
   ans:1, sol:"Function calling (e.g., OpenAI's tools API, Anthropic's tool use) lets an LLM output a structured JSON object specifying which function to call and with what arguments. The host application executes the function and returns results to the model."},

  {cat:"Agentic AI", q:"What does HITL stand for in agentic AI workflows?",
   opts:["Human-In-The-Loop","High-Intelligence Task Loop","Hierarchical Inference Task Layers","Heuristic Iterative Training Logic"],
   ans:0, sol:"HITL (Human-In-The-Loop) refers to checkpoints where a human reviews or approves agent decisions before they are executed. This is especially important for high-stakes or irreversible actions."},

  {cat:"Agentic AI", q:"Which memory type in agents stores information only for the current task/session?",
   opts:["Procedural memory", "Semantic memory", "Episodic memory", "Working memory"],
   ans:3, sol:"Working memory (in-context window) holds information only for the current session. It is cleared once the conversation ends. Long-term memory uses external stores (vector DBs, databases) that persist across sessions."},

  {cat:"Agentic AI", q:"What is the 'Reflexion' framework for LLM agents?",
   opts:["Agents compress their memory to save tokens", "Agents write down what went wrong and try again with it", "Agents get a reward model that scores each of their steps", "Agents send messages to each other to compare results"],
   ans:1, sol:"Reflexion (Shinn et al., 2023) has agents generate verbal self-reflections after failed attempts, storing these in episodic memory. In subsequent trials, the agent uses this memory to avoid repeating mistakes — achieving improvement without retraining."},

  {cat:"Agentic AI", q:"What distinguishes a 'cognitive architecture' from a simple prompt chain?",
   opts:["It has separate parts for memory, planning and action", "It always gives better results than a prompt chain, for any task", "It runs without a language model of any kind", "It uses only neural networks and no other code"],
   ans:0, sol:"A cognitive architecture (like BabyAGI, AutoGPT, or LATS) defines distinct functional modules — perception, memory, planning, execution, reflection — that coordinate to produce goal-directed behavior more robustly than a linear chain of prompts."},

  {cat:"Agentic AI", q:"What is the key limitation of 'context window' as working memory for agents?",
   opts:["It works only for text in the English language", "It is read so fast that the agent skips parts", "It is limited in size and gone after the session", "It cannot hold any structured data like JSON"],
   ans:2, sol:"The context window is finite (even 200K tokens has limits), costly to fill with long histories, and is cleared at session end. For long-horizon tasks, agents need external memory stores (vector DBs, SQL, key-value stores) to persist and retrieve state."},

  {cat:"Agentic AI", q:"What is an 'action space' in agentic AI?",
   opts:["All actions that the agent is able to take", "All rewards that the agent is able to get", "All rooms in which a robot is able to move", "All tokens that the agent is able to write"],
   ans:0, sol:"The action space defines every possible action available to an agent — API calls, database queries, code execution, web search, file operations, or communication with other agents. Designing the right action space is crucial to agent capability and safety."},

  {cat:"Agentic AI", q:"What is 'task decomposition' in agentic AI?",
   opts:["Splitting a large model into smaller ones", "Splitting the model over several GPUs", "Splitting a large goal into smaller steps", "Splitting a long prompt into two halves"],
   ans:2, sol:"Task decomposition (e.g., using chain-of-thought or dedicated planning models) breaks an ambiguous high-level goal (\"write a research report\") into concrete subtasks (search web, read papers, outline, write sections, verify facts) that can be systematically completed."},

  {cat:"Agentic AI", q:"What is the purpose of an 'observation' step in the ReAct loop?",
   opts:["To write the complete output of the agent into a log file on disk", "To feed the result of an action into the next thought", "To let a person watch what the agent is doing", "To measure how much memory the model is using"],
   ans:1, sol:"After an agent takes an action (e.g., calls a search API), the Observation step captures the result and appends it to the context. The agent then reasons over the observation to decide the next action, creating a grounded loop."},

  {cat:"Agentic AI", q:"What is 'agent state' in agentic systems like LangGraph?",
   opts:["The hidden values inside the layers of the model", "The amount of GPU memory that is in use right now", "The settings for the tone and style of the agent", "Data that is passed on and updated from step to step"],
   ans:3, sol:"Agent state is a shared data structure (e.g., a TypedDict in LangGraph) that is read and written at each node in the workflow graph. It tracks the task goal, memory, tool results, and intermediate outputs, enabling stateful multi-step reasoning."},

  {cat:"Agentic AI", q:"What does 'agentic loop' refer to?",
   opts:["A bug that makes the agent repeat one and the same step for ever", "A training method that repeats the same data often", "A chat in which two agents answer each other", "Think, act, look at the result, and repeat until done"],
   ans:3, sol:"The agentic loop is the core execution cycle: the agent perceives its environment, reasons about what to do, takes an action, observes the result, and repeats. This loop continues until the stopping condition (goal achieved, max steps, or user interrupt) is met."},

  {cat:"Agentic AI", q:"What is the main challenge of 'long-horizon task execution' in agents?",
   opts:["Small errors add up, and the context fills up", "The tools stop working after a few calls", "The model switches to a different language", "The model cannot write answers of that length"],
   ans:0, sol:"Over many steps, small errors compound (error compounding), context windows fill up or lose relevant early context, and recovery from wrong intermediate steps becomes harder. Robust agents need checkpointing, error detection, and fallback strategies."},

  {cat:"Agentic AI", q:"In what scenario would you use a 'supervisor' pattern in multi-agent systems?",
   opts:["When all agents should talk directly to each other", "When one agent should direct several specialists", "When each agent should be trained separately", "When a single agent can do the whole task alone"],
   ans:1, sol:"The supervisor pattern uses a central orchestrator LLM that receives the overall task, decides which specialist agent (researcher, coder, writer) to invoke, passes results between them, and synthesizes the final output — like a manager directing a team."},

  {cat:"Agentic AI", q:"What is 'tool chaining' in agentic workflows?",
   opts:["All tools are listed together in the system prompt", "Each tool is tried until one of them gives an answer", "The output of one tool becomes the input of the next", "All tools are started at the same moment in parallel"],
   ans:2, sol:"Tool chaining composes multiple tool calls in sequence, where each tool's output feeds into the next. E.g., search the web → extract key points → summarize → format into a report. This enables complex multi-step pipelines."},

  {cat:"Agentic AI", q:"What is the difference between 'proactive' and 'reactive' agents?",
   opts:["Reactive ones use tools; proactive ones only answer questions", "Proactive ones are always faster, but need a larger model", "Reactive ones wait for a trigger; proactive ones start by themselves", "Proactive ones wait for a trigger; reactive ones start by themselves"],
   ans:2, sol:"Reactive agents respond only to immediate stimuli (user messages, events). Proactive agents have goal-directed behavior — they monitor conditions, anticipate needs, and initiate actions autonomously to achieve objectives, even without direct prompting."},

  {cat:"Agentic AI", q:"What is 'agent scaffolding'?",
   opts:["The code around the model: loop, tools, memory, state", "The process of fine-tuning the model for its task", "The servers and the graphics cards on which the agents are running", "The example answers that are placed in the prompt"],
   ans:0, sol:"Agent scaffolding is the software layer (e.g., LangChain, LangGraph, AutoGen) that orchestrates the LLM. It handles the execution loop, injects retrieved memory, dispatches tool calls, parses outputs, manages state, and handles errors."},

  {cat:"Agentic AI", q:"What is 'goal specification' and why is it critical in agentic AI?",
   opts:["Setting how much memory the agent is allowed to use", "Listing all tools that the agent has available", "Choosing a name and a personality for the agent", "Saying exactly what success means, including the limits"],
   ans:3, sol:"Goal specification defines not just what the agent should do, but how success is measured and what constraints apply. Ambiguous or underspecified goals lead to reward hacking, scope creep, or unintended behavior — a core challenge in AI alignment."},

  {cat:"Agentic AI", q:"What does 'environment' mean in the context of an AI agent?",
   opts:["The data center where the model is running", "Everything the agent can sense and act on", "All texts that the model was trained on", "The language in which the agent was written"],
   ans:1, sol:"The environment is the agent's operational context: all external systems it can observe (read) and act upon (write/call). This includes APIs, file systems, web browsers, databases, users, and other agents. A well-defined environment is key to safe agent design."},

  {cat:"Agentic AI", q:"What is an 'agent persona' and how does it affect behavior?",
   opts:["A curve that shows how the agent was trained", "A picture and a name that show the agent to users in the interface", "A user account with which the agent logs in", "A role, tone and limits set in the system prompt"],
   ans:3, sol:"An agent persona (defined in the system prompt) specifies its role (e.g., 'You are a senior software engineer'), tone, domain expertise, and behavioral rules. This shapes how it interprets queries, what knowledge it prioritizes, and how it communicates."},

  {cat:"Agentic AI", q:"Which technique allows an agent to decide when to stop the agentic loop?",
   opts:["A check for a finished goal or a maximum of steps", "A fixed number of steps, whatever the result is", "A button that the user has to press each time", "A signal from the GPU when it gets too hot"],
   ans:0, sol:"Stopping conditions prevent infinite loops and wasted compute. Common approaches: an LLM decides when it has a final answer (FINISH token), a rule-based check verifies goal completion, or a max_iterations guard terminates after N steps regardless."},

  {cat:"Agentic AI", q:"What is 'parallelization' in multi-agent systems?",
   opts:["One agent is copied, so that it runs on several GPUs", "Independent subtasks run at the same time", "Several agents are trained together", "One long task is run step by step"],
   ans:1, sol:"When subtasks are independent (e.g., researching different sections of a report simultaneously), multiple specialized agents can execute them in parallel, dramatically reducing total wall-clock time compared to sequential single-agent execution."},

  // ─── RAG (Q31–60) ──────────────────────────────────────
  {cat:"RAG", q:"What does RAG stand for in the context of LLMs?",
   opts:["Random Attention Gradient","Recurrent Activation Gate","Retrieval-Augmented Generation","Recursive Auto-regressive Generation"],
   ans:2, sol:"RAG (Retrieval-Augmented Generation), introduced by Lewis et al. (2020), combines a retrieval system that fetches relevant documents with a generative model that uses them as context. This grounds LLM outputs in up-to-date, domain-specific knowledge."},

  {cat:"RAG", q:"In a RAG pipeline, what is the role of the 'retriever'?",
   opts:["Finding the passages that fit the question", "Writing the final answer for the user", "Cutting the documents into passages", "Training the model on the documents"],
   ans:0, sol:"The retriever takes a query (or its embedding), searches a vector store or search index, and returns the top-k most semantically relevant documents/chunks. These are then passed to the generator as context for answer synthesis."},

  {cat:"RAG", q:"What is 'chunking' in a RAG system, and why does it matter?",
   opts:["Joining many documents into one long text", "Encrypting documents before they are stored", "Cutting documents into parts that are easier to find", "Packing documents, so that they need much less space on the disk"],
   ans:2, sol:"Chunking divides large documents into smaller pieces (e.g., 256–1024 tokens). Chunk size affects retrieval quality: too large → irrelevant content is retrieved; too small → insufficient context. Overlap between chunks preserves boundary context."},

  {cat:"RAG", q:"What is 'hybrid search' in RAG?",
   opts:["Asking two different models the same question", "Searching in text and in images together", "Searching in two different databases at once", "Searching by meaning and by keywords together"],
   ans:3, sol:"Hybrid search merges dense vector similarity (semantic understanding) with sparse BM25 keyword matching. Dense search excels at conceptual similarity; sparse search handles exact keywords/product codes. Combining them (e.g., via RRF fusion) improves recall across diverse queries."},

  {cat:"RAG", q:"What is 'reranking' in a RAG pipeline?",
   opts:["A second model sorts the found passages by relevance", "The passages are sorted by date, newest first", "The whole vector index is built again after each change of a document", "The passages are put in the order of the document"],
   ans:0, sol:"After initial retrieval (bi-encoder/ANN), a reranker (typically a cross-encoder) takes each query-document pair and scores them more accurately. This two-stage approach balances recall (fast bi-encoder retrieval) with precision (slow but accurate reranking)."},

  {cat:"RAG", q:"What is 'query rewriting' or 'query expansion' in advanced RAG?",
   opts:["Shortening the question so that it costs fewer tokens", "Correcting only the spelling in the user's question", "Translating the question into the language of the model", "Improving the question so that the search finds more"],
   ans:3, sol:"Query rewriting uses an LLM to rephrase ambiguous queries, decompose multi-hop questions, or generate hypothetical answers (HyDE). This bridges the lexical gap between user language and document language, improving retrieval recall significantly."},

  {cat:"RAG", q:"What is HyDE (Hypothetical Document Embeddings)?",
   opts:["Compressing the documents before their embeddings are computed and stored", "Searching with a made-up answer instead of the question", "Showing the user a likely answer while the search runs", "Training an embedding model on made-up documents"],
   ans:1, sol:"HyDE (Gao et al.) generates a hypothetical document that would answer the query using an LLM, then embeds that document for retrieval. Since hypothetical answers and real answers are often in the same embedding space, this often retrieves more relevant chunks than embedding the sparse original query."},

  {cat:"RAG", q:"What is 'naive RAG' vs 'advanced RAG'?",
   opts:["Naive RAG uses a smaller model for the answers", "Advanced RAG improves the search before and after it runs", "Advanced RAG needs a fine-tuned model to work", "Naive RAG finds passages by keywords only"],
   ans:1, sol:"Naive RAG: embed query → ANN search → stuff chunks into prompt → generate. Advanced RAG adds pre-retrieval (query rewriting, routing), retrieval improvements (hybrid search, reranking), and post-retrieval (compression, iterative refinement, self-RAG verification)."},

  {cat:"RAG", q:"What is the 'lost in the middle' problem in RAG?",
   opts:["Rerankers cannot judge passages of medium relevance", "Passages of medium length are found less often", "Models use the middle of a long context less well", "Documents stored in the middle of the index are lost"],
   ans:2, sol:"Liu et al. (2023) showed that LLMs degrade significantly when the critical information appears in the middle of a long context. RAG systems can mitigate this by ordering the most relevant chunks at the start/end, or using models optimized for long context."},

  {cat:"RAG", q:"What is 'contextual compression' in RAG?",
   opts:["Keeping only the useful sentences of each passage", "Making the weights of the language model smaller with fewer bits", "Writing a shorter system prompt for the model", "Making the index of the vector database smaller"],
   ans:0, sol:"Contextual compression (e.g., LangChain's ContextualCompressionRetriever) post-processes retrieved documents, extracting only the sentences or passages relevant to the query. This reduces irrelevant noise in the context window, improving answer quality and reducing token cost."},

  {cat:"RAG", q:"What is 'self-RAG'?",
   opts:["The model answers without searching in any documents", "The model decides when to search and checks its own answer", "The model trains itself on the documents it has found", "The model writes its own documents first and then searches only in them"],
   ans:1, sol:"Self-RAG (Asai et al., 2023) trains an LLM to generate special tokens (RETRIEVE, ISREL, ISSUP, ISUSE) inline with generation. The model decides on-the-fly whether retrieval is needed, whether retrieved passages are relevant, and whether its output is well-supported."},

  {cat:"RAG", q:"What is 'multi-hop retrieval' in RAG?",
   opts:["The search returns more passages than usual", "The same search is sent to several databases", "The search uses several embedding models at once", "The result of one search shapes the next search"],
   ans:3, sol:"Multi-hop retrieval is needed for questions requiring reasoning across multiple documents (e.g., 'What city was the CEO of Company X born in?'). The first retrieval finds the CEO's name; the second retrieval finds their birthplace — requiring chained queries."},

  {cat:"RAG", q:"What metric is commonly used to evaluate RAG retrieval quality?",
   opts:["BLEU, ROUGE and METEOR", "Perplexity and loss", "Hit rate, MRR and NDCG", "Latency and throughput"],
   ans:2, sol:"Retrieval metrics: Hit Rate (is the answer chunk in top-k?), MRR (reciprocal rank of first relevant result), NDCG (quality-weighted ranking). Generation metrics include faithfulness (is the answer grounded?) and answer relevance. Frameworks like RAGAS automate these."},

  {cat:"RAG", q:"What is 'parent-child chunking' in RAG?",
   opts:["Search in small pieces, but give the model the larger part", "Use one large and one small model for the same search", "Search in the large parts, but give only the small pieces to the model", "Split each document by its headings and subheadings"],
   ans:0, sol:"Parent-child chunking indexes small chunks (for precise semantic retrieval) but returns their larger parent chunks (for richer context) to the LLM. This combines retrieval precision with generation context richness — a key technique in LangChain's ParentDocumentRetriever."},

  {cat:"RAG", q:"What is 'RAG hallucination' and how is it different from standard LLM hallucination?",
   opts:["The answer is correct, but names the wrong source", "The search returns nothing, so there is no answer", "The passages are out of date, but the answer repeats them", "The answer is not supported by the passages it was given"],
   ans:3, sol:"Even with relevant context retrieved, LLMs can still ignore or contradict retrieved information (faithfulness failure) or generate plausible but unsupported claims. RAG reduces but doesn't eliminate hallucination, making faithfulness evaluation (e.g., via RAGAS) essential."},

  {cat:"RAG", q:"What is 'corrective RAG' (CRAG)?",
   opts:["It repairs broken files before they are added to the index", "It corrects spelling mistakes in documents before the search", "It checks the passages and searches elsewhere if they are poor", "It checks the final answer and rewrites wrong sentences"],
   ans:2, sol:"CRAG evaluates retrieved documents for relevance. If relevant: use them. If irrelevant: trigger a web search for better sources. If ambiguous: combine both. A 'knowledge refinement' step decomposes documents into fine-grained knowledge strips, improving generation faithfulness."},

  {cat:"RAG", q:"What is the purpose of metadata filtering in RAG?",
   opts:["Removing those dimensions of the vectors that carry little information", "Limiting the search to matching documents, such as by date", "Making the stored details of a document smaller", "Removing bad words from the answers of the model"],
   ans:1, sol:"Metadata filtering (pre-filtering) narrows the search space before ANN search. Instead of searching all 1M+ chunks, filter to e.g., 'documents from 2024, category=finance' first. This improves retrieval relevance, reduces latency, and cuts costs."},

  {cat:"RAG", q:"What is 'late chunking' or 'late interaction' in RAG?",
   opts:["Comparing query and document token by token at search time", "Comparing one vector for each document with the query", "Waiting with the embeddings until the server is free", "Cutting documents only after the user has asked"],
   ans:0, sol:"Late interaction models (ColBERT, ColPali) retain per-token embeddings rather than compressing to a single vector. At retrieval time, MaxSim or similar operators score all query-token vs document-token pairs, enabling fine-grained matching that single-vector bi-encoders miss."},

  {cat:"RAG", q:"What is the difference between 'closed-domain' and 'open-domain' RAG?",
   opts:["A paid model behind an API, or an open model that you host on your own", "Questions with one answer, or questions with many", "A small model for one task, or a large one for all", "A fixed set of own documents, or open sources like the web"],
   ans:3, sol:"Closed-domain RAG is common in enterprise (customer support, internal knowledge base) where you control the corpus. Open-domain RAG retrieves from broad external sources (web, Wikipedia). Each has different trade-offs in accuracy, freshness, and trust."},

  {cat:"RAG", q:"What is 'streaming RAG' and why is it useful?",
   opts:["Showing the answer word by word while it is written", "Loading the vectors from disk piece by piece", "Running several searches at the same moment", "Adding new documents to the index all the time, while users ask"],
   ans:0, sol:"Streaming RAG sends tokens to the client as the LLM generates them, rather than waiting for the full response. For RAG applications, this reduces the 'time to first token' perceived latency dramatically, improving user experience especially for long answers."},

  {cat:"RAG", q:"What is 'Modular RAG'?",
   opts:["Building one RAG system for each document type", "Splitting the model into several experts", "Building RAG from parts that can be exchanged", "Splitting the index over several servers"],
   ans:2, sol:"Modular RAG (Gao et al., 2023) proposes treating RAG as a set of composable modules — retrieval, reranking, fusion, memory, routing, generation — that can be reconfigured for different tasks. This is more flexible than the fixed naive RAG pattern."},

  {cat:"RAG", q:"What is 'RAPTOR' in the RAG ecosystem?",
   opts:["A fast algorithm for finding the nearest vectors", "A tree of summaries, from details to the big picture", "A transformer that is made for long documents", "A library that reads text from PDF files"],
   ans:1, sol:"RAPTOR (Recursive Abstractive Processing for Tree-Organized Retrieval) clusters chunks, generates summaries of clusters, then clusters and summarizes those — building a tree. Retrieval can happen at multiple levels of abstraction, enabling both fine-grained and high-level queries."},

  {cat:"RAG", q:"What is the significance of 'chunk overlap' in RAG chunking?",
   opts:["The index needs less space on the disk", "Embeddings can be computed in less time", "Chunks that appear several times can be found and removed later", "Text at the border of two chunks is not cut apart"],
   ans:3, sol:"When a document is split at chunk boundaries, sentences that straddle those boundaries lose context. Overlap (e.g., 20% of chunk size) repeats the tail of one chunk at the head of the next, ensuring boundary-spanning information is captured in at least one chunk."},

  {cat:"RAG", q:"How does RAG reduce LLM hallucination?",
   opts:["It uses a larger model that has learned more facts in its training", "It lowers the temperature for each answer", "It gives the model real sources to answer from", "It trains the model again with correct facts"],
   ans:2, sol:"RAG anchors LLM generation to retrieved source documents. Instead of relying purely on memorized parametric knowledge (which may be outdated or incorrect), the model is instructed to base answers on provided context, reducing but not eliminating factual errors."},

  {cat:"RAG", q:"What is 'fusion RAG' or 'RAG-Fusion'?",
   opts:["It joins fine-tuning and search in one training run", "It asks the question in several ways and merges the results", "It merges two vector databases into a single one", "It asks several models and merges their answers"],
   ans:1, sol:"RAG-Fusion generates N paraphrased versions of the original query, retrieves documents for each, and merges all results using RRF (Reciprocal Rank Fusion). This reduces retrieval gaps from any single query formulation and improves recall across diverse query phrasings."},

  {cat:"RAG", q:"What is 'Agentic RAG'?",
   opts:["An agent decides when, where and how often to search", "A team of people checks the found passages", "A second model is added to a normal RAG pipeline, to rerank passages", "A robot reads the documents with a camera"],
   ans:0, sol:"Agentic RAG uses an LLM agent to orchestrate retrieval dynamically: the agent decides whether to retrieve, formulates targeted queries, evaluates retrieved content, and can perform multiple retrieval rounds. This goes beyond static one-shot retrieval."},

  {cat:"RAG", q:"What is the purpose of a 'knowledge graph' in advanced RAG?",
   opts:["It makes the computing of embeddings much faster", "It stores the weights of the model in a compact form", "It draws a picture of the steps that an agent takes", "It stores how things are connected, not only similar text"],
   ans:3, sol:"Knowledge graphs represent entities and their relationships as nodes and edges. GraphRAG combines vector similarity search with graph traversal, enabling multi-hop reasoning (A→B→C) and retrieval of structurally related information that semantic similarity alone might not surface."},

  {cat:"RAG", q:"What is 'iterative RAG' or 'recursive RAG'?",
   opts:["Each answer helps to write a better next search", "The embeddings are trained again after each search", "The documents are cut into smaller and smaller parts", "The same search is repeated until it gives a result"],
   ans:0, sol:"Iterative RAG performs multiple retrieve-generate cycles. After the first retrieval and partial answer generation, the agent identifies knowledge gaps, formulates targeted follow-up queries, retrieves again, and refines the answer — enabling complex multi-hop reasoning."},

  {cat:"RAG", q:"How does 'semantic caching' improve RAG performance?",
   opts:["The most used documents are kept in the memory", "The index of the vectors is compressed, so that it fits into memory", "A similar earlier question gives its saved answer again", "The weights of the model are loaded only once"],
   ans:2, sol:"Semantic caching stores (query_embedding, result) pairs. For new queries within a similarity threshold of cached queries, the cached result is returned instantly — bypassing vector search and LLM inference. Tools like GPTCache implement this for RAG pipelines."},

  {cat:"RAG", q:"What is 'document grading' in a RAG system?",
   opts:["A score that is given when a document is stored", "A check whether a found passage fits the question", "A mark for the quality of the language in a text", "A rating of the document by the users of the app"],
   ans:1, sol:"Document grading (used in LangGraph RAG tutorials) uses an LLM to score each retrieved chunk for relevance to the query. Irrelevant chunks are filtered out before generation, improving answer faithfulness and reducing context noise."},

  {cat:"RAG", q:"What is the 'knowledge cutoff' problem in LLMs and how does RAG address it?",
   opts:["The model forgets old facts over time; RAG brings them back", "The model stops in the middle of long texts; RAG splits them into smaller parts", "The model knows nothing after its training; RAG adds new facts", "The model may not speak about news; RAG removes the limit"],
   ans:2, sol:"LLMs are trained on static datasets with a knowledge cutoff. Events, research, or facts after this date are unknown to the model. RAG enables LLMs to access fresh, current documents at query time — combining the language ability of LLMs with always-fresh retrieval systems."},

  // ─── LLM (Q61–90) ─────────────────────────────────────
  {cat:"LLM", q:"What is the 'transformer' architecture primarily characterized by?",
   opts:["Feed-forward layers and nothing else", "Self-attention between all tokens", "Convolution filters over the text", "Recurrent connections between steps"],
   ans:1, sol:"Transformers (Vaswani et al., 2017) use self-attention to compute relationships between all tokens in parallel. Unlike RNNs, there are no recurrent connections — the entire sequence is processed simultaneously, enabling massive parallelization and capturing long-range dependencies."},

  {cat:"LLM", q:"What is 'context length' in an LLM?",
   opts:["The number of layers that the model has between input and output", "The number of texts the model was trained on", "The number of minutes a conversation may last", "The number of tokens the model can handle at once"],
   ans:3, sol:"Context length (context window) defines how many tokens the model can 'see' at once. Tokens include both the prompt (input) and the generated output. Longer contexts (e.g., 128K, 1M tokens) enable processing of books, long codebases, or extended conversations."},

  {cat:"LLM", q:"What is 'temperature' in LLM text generation?",
   opts:["A setting for how hot the GPU may get", "A setting for how fast the model learns", "A setting for how long the answer may be", "A setting for how random the next token is"],
   ans:3, sol:"Temperature T scales the logit distribution before softmax. T→0 makes the model near-deterministic (always picks the top token); T=1 is standard; T>1 increases randomness. For factual RAG tasks, low temperature (0.0–0.3) is preferred; for creative tasks, higher values work better."},

  {cat:"LLM", q:"What is 'RLHF' (Reinforcement Learning from Human Feedback)?",
   opts:["People correct the model while it talks to users", "People write all of the answers by hand, and the model learns to copy them", "People rank answers, and the model learns what they prefer", "People choose which model gets more computing time"],
   ans:2, sol:"RLHF (used in InstructGPT, ChatGPT, Claude) has humans rank LLM outputs, trains a reward model on these rankings, then uses PPO (Proximal Policy Optimization) RL to fine-tune the LLM to maximize the reward — aligning the model with human preferences."},

  {cat:"LLM", q:"What is 'Chain-of-Thought' (CoT) prompting?",
   opts:["Asking the model to write its reasoning before the answer", "Sending the output of one call into the next call", "Asking the model for a longer and more polite answer", "Asking the model to write its answer as code"],
   ans:0, sol:"CoT prompting (Wei et al., 2022) encourages LLMs to generate intermediate reasoning steps before the final answer. This dramatically improves performance on math, logic, and multi-step reasoning by making the model's thinking explicit and allowing it to catch errors."},

  {cat:"LLM", q:"What is 'few-shot prompting'?",
   opts:["Training the model on a few examples of the task", "Showing a few examples of the task in the prompt", "Asking the same question a few times in a row", "Using as few tokens as possible in the prompt"],
   ans:1, sol:"Few-shot prompting includes N demonstration examples in the prompt (typically 3–10). The model uses these as in-context learning signal to understand the task format, style, and constraints without any weight updates — a key strength of large models."},

  {cat:"LLM", q:"What is the difference between 'encoder-only', 'decoder-only', and 'encoder-decoder' transformer architectures?",
   opts:["For training, for testing, and for production", "For writing, for understanding, and for images", "For small data sets, for medium data sets, and for very large data sets", "For understanding, for writing, and for turning text into text"],
   ans:3, sol:"Encoder-only (BERT, RoBERTa): bidirectional attention, best for classification, NER, embeddings. Decoder-only (GPT-4, Llama, Claude): causal/autoregressive, best for text generation. Encoder-decoder (T5, BART): separate encoder and decoder, best for translation, summarization, Q&A."},

  {cat:"LLM", q:"What is 'top-p (nucleus) sampling' in LLM generation?",
   opts:["Choosing P complete answers of the model and then keeping only the best one", "Choosing from the likeliest tokens that together reach P", "Choosing always the one token with the highest score", "Choosing from a fixed number of P tokens each time"],
   ans:1, sol:"Nucleus sampling (Holtzman et al.) samples from the minimal vocabulary set whose cumulative probability ≥ p (e.g., 0.9). Unlike top-k (which always samples from exactly k tokens), top-p adapts to the distribution — sampling from fewer tokens when the model is confident, more when uncertain."},

  {cat:"LLM", q:"What is 'fine-tuning' an LLM and when would you use it over RAG?",
   opts:["Training from zero; good when no model exists yet", "Adding new layers; good when the model is too small", "Changing the weights; good for style and stable knowledge", "Adding documents to the prompt; good for changing facts"],
   ans:2, sol:"Fine-tuning adapts the model's parametric knowledge to a specific domain, style, or behavior. Use it when: knowledge is stable (not frequently updated), consistent format/style is needed, or complex reasoning patterns must be internalized. Use RAG when: knowledge must be current, sources need to be cited, or data is proprietary/large."},

  {cat:"LLM", q:"What is 'LoRA' (Low-Rank Adaptation) in LLM fine-tuning?",
   opts:["Training small extra matrices instead of all weights", "Storing all weights of the model with a lower precision", "Removing the weights that matter the least", "Training only the last layer of the model"],
   ans:0, sol:"LoRA (Hu et al., 2021) freezes the original model weights and injects small trainable rank-decomposition matrices (W = W₀ + BA, rank r ≪ d) into attention layers. This reduces trainable parameters from billions to millions, enabling fine-tuning on consumer hardware without catastrophic forgetting."},

  {cat:"LLM", q:"What is 'prompt engineering' and why does it matter?",
   opts:["Building chips that read prompts in less time", "Changing the weights until the prompt works", "Designing the input so that the model does what you want", "Translating a prompt into as many languages as possible"],
   ans:2, sol:"Prompt engineering involves crafting the instruction, context, examples, and output format to guide LLM behavior. Well-engineered prompts dramatically affect output quality, consistency, and safety — often outperforming naive approaches without any model training."},

  {cat:"LLM", q:"What is 'hallucination' in LLMs?",
   opts:["The model repeats the question of the user instead of giving an answer", "The model states something false as if it were a fact", "The model runs out of memory and stops", "The model refuses to answer a harmless question"],
   ans:1, sol:"Hallucination occurs because LLMs generate text based on statistical patterns rather than retrieving facts. They can confidently invent citations, names, events, or technical details that sound plausible but are false. RAG, grounding, and factuality evaluation are key mitigations."},

  {cat:"LLM", q:"What is 'in-context learning' (ICL)?",
   opts:["Learning a task by updating the last layer", "Learning a task from examples in the prompt alone", "Learning a task from a large set without labels", "Learning a task from the feedback of users"],
   ans:1, sol:"ICL (demonstrated with GPT-3) shows that sufficiently large LLMs can perform novel tasks (translation, classification, arithmetic) by observing a few examples in the prompt — no gradient updates needed. Emergent at scale, ICL is a key property enabling versatile LLM-based applications."},

  {cat:"LLM", q:"What is 'tokenization' in LLMs?",
   opts:["Cutting text into the units that a model reads", "Turning all letters of a text into lowercase", "Turning the output of a model into binary form", "Encrypting a text before it goes to the model"],
   ans:0, sol:"Tokenizers (e.g., BPE, SentencePiece, tiktoken) convert raw text into integer token IDs. Most modern LLMs use BPE or similar, where common subwords get single tokens. Tokenization affects context length (1 token ≈ 0.75 words in English), cost, and model behavior."},

  {cat:"LLM", q:"What is 'attention mechanism' in transformers and what problem does it solve?",
   opts:["Each token looks only at the one just before it", "Some tokens are switched off in the training, to avoid overfitting", "Some parts of the memory are read before others", "Each token can look at all others, even far away ones"],
   ans:3, sol:"Self-attention computes Query, Key, Value projections for each token. Attention scores (softmax(QKᵀ/√d)) weight how much each position attends to others. This captures long-range dependencies (e.g., a pronoun referring to an entity 500 tokens earlier) in O(n²) time."},

  {cat:"LLM", q:"What is 'beam search' in LLM decoding?",
   opts:["Keeping several candidate texts and extending the best", "Searching for the best settings before the training", "Searching the training data for wrong examples", "Keeping only the most likely token in each step"],
   ans:0, sol:"Beam search keeps the top-B (beam width) most likely partial sequences at each generation step, expanding each by all vocabulary tokens and pruning to top-B. It finds higher-probability sequences than greedy search but at B× the compute cost. Common in translation; less used for open-ended generation."},

  {cat:"LLM", q:"What are 'emergent abilities' in LLMs?",
   opts:["Skills that researchers program by hand", "Skills that a model loses when it grows", "Skills that are added later by fine-tuning", "Skills that show up only in larger models"],
   ans:3, sol:"Emergent abilities (Wei et al., 2022) are capabilities that appear unpredictably at certain scale thresholds and are absent in smaller models. Examples: arithmetic (appears ~100B params), chain-of-thought reasoning, multilingual translation. This makes scaling LLMs qualitatively different from small models."},

  {cat:"LLM", q:"What is 'speculative decoding' in LLM inference?",
   opts:["The model guesses what the user will ask next", "The model trains on data that it wrote itself", "A small model guesses tokens, the large one checks them", "A large model guesses tokens, the small one checks them"],
   ans:2, sol:"Speculative decoding (Leviathan et al.) uses a small fast draft model to propose K tokens at once, then the large model verifies all K tokens in one parallel forward pass. Accepted tokens are kept; rejected ones are resampled. This achieves 2–4× speedup with identical output distribution."},

  {cat:"LLM", q:"What is 'KV cache' in LLM inference?",
   opts:["It keeps the weights on disk, so that the start is faster", "It keeps found documents, so that the search runs only once", "It keeps earlier attention results, so they are not computed again", "It keeps earlier answers, so that a question that comes again costs nothing at all"],
   ans:2, sol:"During autoregressive generation, each new token attends to all previous tokens. Without KV cache, all previous K,V matrices would be recomputed for each token — O(n²) per step. KV cache stores K,V from past tokens, reducing each step to O(n) by reusing previous computations."},

  {cat:"LLM", q:"What is 'Constitutional AI' (CAI) in the context of LLM alignment?",
   opts:["The model improves its answers with a list of written principles", "The model follows the laws of the country where it is used", "The model writes rules that people later vote on", "The model is checked by a second model for each answer"],
   ans:0, sol:"CAI (Anthropic, 2022) has the LLM critique and revise its own harmful outputs using a written constitution of principles (e.g., 'don't assist with harmful tasks'). A model fine-tuned on these self-critiques shows reduced harm with less reliance on human labeling of toxic examples."},

  {cat:"LLM", q:"What is 'system prompt' in LLM APIs?",
   opts:["The command that starts the server of the model", "Instructions that set role and rules before the chat", "The first message that the user writes in the chat window", "The hidden state of the model before it starts"],
   ans:1, sol:"The system prompt (supported by GPT-4, Claude, Gemini, etc.) is a privileged instruction given at the start of a conversation. It defines the assistant's persona, domain, safety rules, output format, and behavioral constraints. It persists across the conversation."},

  {cat:"LLM", q:"What is 'quantization' in the context of LLM deployment?",
   opts:["Splitting the training over several graphics cards", "Adding weights until the model is exact enough", "Storing weights with fewer bits, to save memory", "Counting how many answers of a model are correct"],
   ans:2, sol:"Quantization compresses model weights from FP16/BF16 (16-bit) to INT8 (8-bit) or INT4 (4-bit), reducing VRAM by 2–4×. Techniques like GPTQ, AWQ, and llama.cpp's GGUF enable running large models on consumer GPUs with minimal accuracy degradation."},

  {cat:"LLM", q:"What is 'Mixture of Experts' (MoE) architecture in LLMs?",
   opts:["A vote among several separate models decides which answer is the best", "A gate sends each token to a few parts of the network", "A training job is split over several machines", "A group of people rates the answers of the model"],
   ans:1, sol:"MoE (used in Mixtral, GPT-4 reportedly) has many expert FFN layers per transformer block but only activates K (e.g., 2) per token via a learned router. This gives a model with e.g. 8 experts and 2 active the capacity of a large model at the inference cost of a smaller one."},

  {cat:"LLM", q:"What is 'perplexity' as an LLM evaluation metric?",
   opts:["How well the model predicts text it has not seen", "How often users do not understand an answer", "How different the answers of the model are", "How long the model needs for its first token"],
   ans:0, sol:"Perplexity = exp(average NLL) measures how 'surprised' a language model is by a test corpus. Lower perplexity = better language model. It's an intrinsic metric useful for comparing model quality on the same distribution but doesn't directly measure factuality, helpfulness, or safety."},

  {cat:"LLM", q:"What is 'token budget' management in LLM applications?",
   opts:["Buying a fixed number of tokens for each month", "Limiting how many users may send questions to the app at the same time", "Measuring how many tokens are written per second", "Deciding how much context each part of the prompt gets"],
   ans:3, sol:"Every LLM API call has token limits and per-token costs. Token budget management involves: compressing system prompts, summarizing old history, selecting only the most relevant retrieved chunks, and reserving output tokens. Frameworks like LangChain have utilities for this."},

  // ─── VECTOR DB (Q91–115) ──────────────────────────────
  {cat:"Vector DB", q:"What is a vector database, and how does it differ from a traditional relational database?",
   opts:["It can do matrix operations, but no search", "It stores each row of a table as a vector of single bits", "It runs normal SQL on several cores at once", "It finds similar vectors instead of exact matches"],
   ans:3, sol:"Vector databases (Pinecone, Weaviate, Qdrant, Milvus, ChromaDB) store embedding vectors and retrieve the nearest neighbors via approximate algorithms (HNSW, IVF). Unlike SQL's exact-match B-tree indexes, vector DBs support semantic similarity search — finding 'close' rather than 'equal' items."},

  {cat:"Vector DB", q:"What is HNSW (Hierarchical Navigable Small World)?",
   opts:["A chip that compares many vectors at the same time", "A graph with several layers for fast approximate search", "A database that is spread over many small servers", "A neural network for sequences with several levels"],
   ans:1, sol:"HNSW (Malkov & Yashunin, 2018) constructs a multi-layer navigable small world graph over vectors. Search starts at the top layer (few long-range links), greedily descends to find neighbors, then refines at the bottom dense layer. Achieves excellent recall-speed tradeoff; used in Faiss, Qdrant, Weaviate."},

  {cat:"Vector DB", q:"What does 'ANN' stand for in vector search?",
   opts:["Approximate nearest neighbor", "Aligned numeric normalizing", "Artificial neural network for vectors", "Automated normal notation"],
   ans:0, sol:"ANN (Approximate Nearest Neighbor) algorithms find vectors close to the query without exhaustively comparing all N vectors. This trades a small recall loss for massive speed gains (sub-millisecond at scale). HNSW, IVF, ScaNN, and Annoy are popular ANN algorithms."},

  {cat:"Vector DB", q:"What is the 'cosine similarity' metric used in vector search?",
   opts:["It compares the length of vectors, not their direction", "It measures the straight distance between two points", "It compares the direction of vectors, not their length", "It counts how many values two vectors have in common"],
   ans:2, sol:"Cosine similarity = (A·B)/(|A||B|) measures the cosine of the angle between vectors. It's direction-sensitive, not magnitude-sensitive — making it ideal for embeddings where direction encodes meaning. For unit-normalized vectors, cosine similarity equals the dot product."},

  {cat:"Vector DB", q:"What is 'IVF' (Inverted File Index) in vector search?",
   opts:["Vectors are linked in a graph, and the search follows it from node to node", "Vectors are reversed, and the search runs backwards", "Vectors are grouped, and only the nearest groups are searched", "Vectors are sorted, and the search starts in the middle"],
   ans:2, sol:"IVF clusters the dataset into K centroids (via k-means). At search time, only vectors in the nprobe nearest clusters are compared against the query. IVF dramatically reduces search space (from N to ~N/K vectors) at the cost of recall if the relevant vector's cluster isn't probed."},

  {cat:"Vector DB", q:"What is 'scalar quantization' (SQ) and 'product quantization' (PQ) in vector DBs?",
   opts:["Two ways to spread vectors over more servers", "Two ways to store vectors in much less memory", "Two ways to bring vectors to the same length", "Two ways to measure the distance of vectors"],
   ans:1, sol:"Scalar Quantization maps float32 values to int8, saving 4× memory. Product Quantization (Jégou et al.) splits vectors into M sub-vectors, quantizes each with a small codebook (256 centroids), and stores only codebook indices — achieving 8–32× compression. Faiss uses PQ extensively."},

  {cat:"Vector DB", q:"What is a 'namespace' or 'collection' in a vector database?",
   opts:["A list of the fields that each vector must have", "A copy of the index on another server, which is only for reading", "A rule for how the embeddings should be named", "A separate area for the vectors of one user or topic"],
   ans:3, sol:"Collections (Qdrant, Milvus) or indexes (Pinecone) partition the vector space. Each collection has its own schema (dimensionality, distance metric, metadata). Namespace/collection separation is critical for multi-tenant RAG applications where different users/tenants must not see each other's data."},

  {cat:"Vector DB", q:"What is the 'recall' metric in the context of ANN vector search evaluation?",
   opts:["The share of the true neighbors that the search found", "The share of facts that the model remembered", "The share of queries that were fast enough", "The share of memory that was saved"],
   ans:0, sol:"Recall@k = |ANN top-k ∩ Exact top-k| / k. A recall of 0.95 means ANN finds 95% of the true top-k nearest neighbors. High recall with high speed (throughput) is the core ANN trade-off, controlled by parameters like ef_search in HNSW or nprobe in IVF."},

  {cat:"Vector DB", q:"What is 'dense retrieval' vs 'sparse retrieval'?",
   opts:["Dense search is exact; sparse search is approximate", "Dense search compares words; sparse search compares meaning", "Dense search reads all documents; sparse search only some", "Dense search compares meaning; sparse search compares words"],
   ans:3, sol:"Dense retrieval (DPR, bi-encoders) embeds queries and documents as continuous dense vectors, capturing semantic meaning. Sparse retrieval (BM25, SPLADE) uses high-dimensional sparse term-frequency vectors, excelling at exact keyword/entity matching. Hybrid search combines both."},

  {cat:"Vector DB", q:"What is 'upsert' in the context of a vector database?",
   opts:["Move a vector from one index to another", "Insert the vector only if the ID does not exist", "Insert the vector, or update it if the ID exists", "Sort the vectors from the smallest to the largest"],
   ans:2, sol:"Upsert (update + insert) is the standard way to add vectors to most vector DBs (Pinecone, Qdrant). If the provided ID already exists, the stored vector and metadata are replaced; otherwise a new entry is created. This simplifies incremental indexing pipelines."},

  {cat:"Vector DB", q:"What is 'filtered vector search' and why is it critical for RAG?",
   opts:["Similar in meaning, without vectors of low quality", "Similar in meaning, but only in some dimensions", "Similar in meaning, and also matching a condition", "Similar in meaning, for users who may see it all"],
   ans:2, sol:"Filtered search is essential for multi-tenant RAG, time-bounded retrieval, and structured data. Challenge: filters applied post-ANN miss valid results (filtered recall problem); filters applied pre-ANN can be slow. Modern DBs (Qdrant, Weaviate) handle this efficiently with pre-filtering indexes."},

  {cat:"Vector DB", q:"What is 'Faiss' and who developed it?",
   opts:["A library from Google for searching in plain text", "A library from Meta for searching similar vectors", "A database from OpenAI for storing documents", "A standard for searching in several companies"],
   ans:1, sol:"Faiss (Facebook AI Similarity Search) by Meta AI provides optimized implementations of IVF, HNSW, PQ, and other ANN algorithms. It's the foundation for many vector databases and RAG systems, offering both CPU and GPU implementations in C++ with Python bindings."},

  {cat:"Vector DB", q:"What is the significance of vector 'dimensionality' in a vector database?",
   opts:["More dimensions cost space on the disk, but they never change the speed or the quality", "More dimensions are not possible, as 768 is the standard", "More dimensions always give better results at the same cost", "More dimensions can hold more meaning, but cost memory and time"],
   ans:3, sol:"Embedding dimension ranges from 384 (all-MiniLM-L6) to 3072 (text-embedding-3-large). Higher dimensions capture more nuance but increase memory (4× dim bytes per vector) and can slow ANN search. The curse of dimensionality makes distance less discriminative at very high dimensions. PCA/Matryoshka embeddings offer flexible trade-offs."},

  {cat:"Vector DB", q:"What is the 'Matryoshka Representation Learning' (MRL) technique for embeddings?",
   opts:["Embeddings that are stored in databases inside databases", "Embeddings that several models have made together", "Embeddings that work for many languages at once", "Embeddings that still work when you cut them shorter"],
   ans:3, sol:"MRL (Kusupati et al.) trains embeddings so that the first d dimensions of an n-d embedding are themselves a meaningful d-dimensional embedding. This enables adaptive-length retrieval: use 256d for fast coarse retrieval, then 1536d for precise reranking — the foundation of OpenAI's text-embedding-3 models."},

  {cat:"Vector DB", q:"What is the difference between Pinecone, Qdrant, Weaviate, and Chroma as vector databases?",
   opts:["They differ in hosting, language, filters and purpose", "They all use the same index and the same API", "They all run only in the cloud of their maker", "They are the same product under different names"],
   ans:0, sol:"Pinecone: fully managed, serverless, best for production at scale. Qdrant: open-source/managed, Rust-based, excellent filtered search. Weaviate: open-source, GraphQL API, multimodal, hybrid BM25+vector. Chroma: simple Python API, great for local dev and prototyping. Milvus: high-scale open-source with GPU support."},

  {cat:"Vector DB", q:"What is 'sparse + dense hybrid index' in vector databases?",
   opts:["One index with keyword vectors and meaning vectors", "One index for tables and one for normal text", "One index that stores each document twice", "One index on a fast disk and a second one on a slow disk"],
   ans:0, sol:"Hybrid indexes (supported by Weaviate, Qdrant, Elasticsearch) maintain both a sparse BM25 inverted index and a dense HNSW vector index simultaneously. A query can retrieve candidates from both, then merge results via RRF or learned fusion — achieving higher recall than either alone."},

  // ─── EMBEDDINGS (Q116–140) ─────────────────────────────
  {cat:"Embeddings", q:"What is a 'text embedding' in the context of NLP and LLMs?",
   opts:["A short text that replaces a longer one in the prompt", "Numbers that place texts of similar meaning close together", "A piece of HTML that is placed inside a text", "Numbers that count how often each word is in a text"],
   ans:1, sol:"Text embeddings convert words, sentences, or documents into fixed-length dense vectors (e.g., 768d or 1536d float32). The vector space is trained so semantically similar texts cluster nearby. Used in semantic search, RAG, clustering, classification, and anomaly detection."},

  {cat:"Embeddings", q:"What is a 'bi-encoder' architecture for embeddings?",
   opts:["A text is encoded by a small model that has only two layers", "A text is read twice, forwards and then backwards", "Query and document are encoded separately into vectors", "Query and document are read together by one model"],
   ans:2, sol:"Bi-encoders (e.g., Sentence-BERT, E5, GTE) encode queries and documents independently into single vectors. Documents can be pre-embedded offline; at search time only the query is encoded. This enables fast ANN search but sacrifices the fine-grained token interaction a cross-encoder would provide."},

  {cat:"Embeddings", q:"What is a 'cross-encoder' and how does it differ from a bi-encoder?",
   opts:["It reads query and document together: better, but slower", "It compares images with the texts that describe them", "It compares texts in two different languages", "It encodes each of them alone: faster, but less exact"],
   ans:0, sol:"Cross-encoders concatenate query and document and pass through a transformer together — allowing full attention between all token pairs. This produces more accurate relevance scores than bi-encoders but requires fresh inference per query-document pair (O(N) at query time), making them ideal for reranking top-k candidates."},

  {cat:"Embeddings", q:"What is 'semantic similarity' vs 'lexical similarity'?",
   opts:["Results of a model, compared with those of a person", "Long texts, compared with short ones", "Meaning, compared with the words that are used", "Words that are used, compared with the meaning"],
   ans:2, sol:"Lexical similarity (BM25, Jaccard, edit distance) counts shared tokens. Semantic similarity (cosine of embeddings) captures meaning — 'what causes a fever' and 'fever etiology' are semantically similar despite sharing no words. Embeddings excel at semantic matching; BM25 at exact-match recall."},

  {cat:"Embeddings", q:"What is 'sentence-transformers' (SBERT)?",
   opts:["A model that finds the subject of a sentence", "A library that splits text into sentences", "A model that corrects the grammar of sentences", "A library for embeddings of whole sentences"],
   ans:3, sol:"SBERT (Reimers & Gurevych, 2019) fine-tunes BERT using siamese networks and cosine-similarity loss. It produces sentence embeddings 5× faster than cross-encoder BERT and 100× more suitable for clustering/search — making BERT practical for large-scale semantic similarity."},

  {cat:"Embeddings", q:"What is 'contrastive learning' in embedding training?",
   opts:["Similar pairs move closer, different pairs move apart", "Two models compete with each other, and only the better one is kept", "Large gradients are compared with small ones", "Images get more contrast before the training"],
   ans:0, sol:"Contrastive learning (SimCSE, E5, OpenAI embeddings) uses positive pairs (same meaning, paraphrases) and negative pairs (different meaning) to shape the embedding space. The InfoNCE loss maximizes similarity for positives and minimizes it for negatives, creating a well-structured semantic space."},

  {cat:"Embeddings", q:"What is 'hard negative mining' in embedding training?",
   opts:["Training only with those examples that are surely right", "Training with wrong examples that look almost right", "Training with wrong examples chosen at random", "Training again on examples that caused an error"],
   ans:1, sol:"Easy negatives (very different examples) don't provide useful gradients. Hard negatives are semantically similar but not equivalent (e.g., 'Paris is the capital of France' vs 'London is the capital of France'). Training with hard negatives forces the model to learn fine-grained distinctions, crucial for high-precision retrieval."},

  {cat:"Embeddings", q:"What does 'embedding dimensionality reduction' mean and what are common techniques?",
   opts:["Making the number of stored vectors smaller", "Making vectors shorter, for example with PCA", "Making the weights of a model smaller with int8", "Making vectors longer, for more precise results"],
   ans:1, sol:"PCA reduces linear variance; UMAP/t-SNE preserve local structure for visualization. For production RAG, truncating Matryoshka embeddings or using PCA to e.g. 256d can reduce storage by 6× and speed up ANN search, with modest recall loss. Balances efficiency vs. embedding quality."},

  {cat:"Embeddings", q:"What is 'domain-specific embedding' and why might you need it for RAG?",
   opts:["One that is stored on a server in a certain country, by law", "One that works in a single language only", "One that is made for a certain type of GPU", "One trained on texts of a field, like law or medicine"],
   ans:3, sol:"General embeddings may poorly represent specialized terminology (medical ICD codes, legal clauses, financial instruments). Domain-specific embeddings (BioBERT, LegalBERT, CodeBERT, or fine-tuned E5) better capture these nuances, significantly improving retrieval quality for specialized RAG systems."},

  {cat:"Embeddings", q:"What is 'asymmetric semantic search' in the context of embeddings?",
   opts:["Questions and documents are in different languages", "The score from A to B is not the same as from B to A", "Questions use fewer dimensions than documents", "Short questions are matched with long documents"],
   ans:3, sol:"Asymmetric search (e.g., question → paragraph) involves short queries and long documents. Some embedding models (MS-MARCO fine-tuned) are specifically trained for this asymmetry. Using symmetric models here can hurt performance because query and document embeddings live in different regions of the space."},

  {cat:"Embeddings", q:"What is the 'embedding gap' problem in RAG?",
   opts:["The training data of the model has missing years", "The vectors have too many dimensions to compare", "Questions and documents are written in different ways", "The vector database has no space for more vectors"],
   ans:2, sol:"The embedding gap: query 'what is photosynthesis?' vs document starting with 'Photosynthesis is a process by which...' — the query embedding may not closely match the document embedding even though the document answers it. Techniques: HyDE, asymmetric fine-tuning, or query expansion bridge this gap."},

  {cat:"Embeddings", q:"What is a 'late chunking' embedding strategy?",
   opts:["Encode each chunk only when a user asks for it", "Cut the document into chunks first, then encode each chunk alone", "Encode the chunks again when the model is updated", "Encode the whole document first, then pool each chunk"],
   ans:3, sol:"Late chunking (JinaAI, 2024) first encodes the entire document with a long-context model (capturing full context), then extracts chunk embeddings from the resulting token embeddings. This preserves global document context within each chunk embedding, unlike standard chunking where each chunk is encoded in isolation."},

  {cat:"Embeddings", q:"What is the BGE (BAAI General Embedding) model?",
   opts:["Open embedding models from a research institute in Beijing", "A method for computing embeddings in the background", "A benchmark for comparing different embedding models", "Closed embedding models that run only at Google"],
   ans:0, sol:"BGE models (BGE-M3, BGE-large-en) by BAAI consistently top the MTEB leaderboard. BGE-M3 supports 100+ languages, multiple retrieval functions (dense, sparse, multi-vector ColBERT-style), and long context (8192 tokens) — making it a popular open-source choice for production RAG."},

  {cat:"Embeddings", q:"What is 'MTEB' (Massive Text Embedding Benchmark)?",
   opts:["A benchmark that compares embedding models on many tasks", "A framework that trains one model on many tasks", "A test of how much memory an embedding model needs on a normal server", "A data set of texts for training language models"],
   ans:0, sol:"MTEB (Muennighoff et al., 2022) is the de facto standard for evaluating embedding models. It covers retrieval (like BEIR), clustering, classification, STS, reranking, etc. Leaderboard rankings guide model selection for RAG — higher MTEB retrieval scores correlate with better RAG performance."},

  {cat:"Embeddings", q:"What is 'ColBERT' and how does it differ from standard bi-encoders?",
   opts:["It reads query and document together, as one text", "It keeps one vector for each token, not one for the text", "It keeps one vector for the text, not one for each token", "It reads tables column by column, not row by row"],
   ans:1, sol:"ColBERT (Khattab & Zaharia) keeps all token embeddings instead of pooling to one vector. At retrieval: for each query token, find the maximum similarity with any document token (MaxSim), then sum these per-query-token maxima. This 'late interaction' is more expressive than single-vector bi-encoders and faster than cross-encoders."},

  {cat:"Embeddings", q:"What is 'sparse embedding' (SPLADE, BM25)?",
   opts:["Vectors that are trained on very little data", "Vectors that are saved without their documents", "Vectors that are mostly zero, with weights for words", "Vectors that are short, with weights for meaning"],
   ans:2, sol:"Sparse embeddings (SPLADE) are high-dimensional vectors (dim = vocabulary size ~30K) where most values are 0. Non-zero values represent learned term importance. SPLADE extends BM25 with neural term expansion — better than BM25 but searchable with inverted indexes. Used in hybrid RAG retrieval."},

  // ─── LANGCHAIN (Q141–160) ─────────────────────────────
  {cat:"LangChain", q:"What is LangChain and what problem does it solve?",
   opts:["A library for fine-tuning models on your own data", "A framework that connects models, tools, memory and data", "A cloud service on which you can deploy and run your own language models", "A blockchain that stores texts for training models"],
   ans:1, sol:"LangChain (Harrison Chase, 2022) provides building blocks for LLM apps: Prompt templates, LLM wrappers, Chains (pipelines), Agents, Memory, Retrievers, and Tool integrations. It abstracts the boilerplate of LLM orchestration so developers focus on application logic."},

  {cat:"LangChain", q:"What is a 'Chain' in LangChain?",
   opts:["Blocks of data that cannot be changed any more", "Prompts that are saved in a list for later", "Rounds of fine-tuning that build on each other", "Steps in which each output feeds the next one"],
   ans:3, sol:"LangChain Chains compose multiple operations: e.g., a RetrievalQAChain = retriever → stuff_documents → prompt_template → LLM → output_parser. Chains abstract multi-step LLM workflows into reusable, testable objects with standard input/output interfaces."},

  {cat:"LangChain", q:"What is LCEL (LangChain Expression Language)?",
   opts:["A way to write documentation for components", "A way to build an app without any code", "A way to join components with the pipe sign", "A way to test how good the answers are"],
   ans:2, sol:"LCEL (v0.1+) uses Python's | operator to chain Runnables: `chain = prompt | llm | output_parser`. Every LCEL chain automatically supports .stream(), .invoke(), .batch(), and .ainvoke() with the same code, plus built-in LangSmith tracing. This replaced the older verbose Chain classes."},

  {cat:"LangChain", q:"What is a 'Runnable' in LangChain's architecture?",
   opts:["Any function that runs on the graphics card", "Any thread that runs in the background", "Any script that starts the application", "Any part with invoke, stream and batch"],
   ans:3, sol:"Runnables are the universal interface in LangChain v0.1+. Any object with .invoke(input) → output is a Runnable. LLMs, ChatModels, PromptTemplates, Retrievers, OutputParsers, and custom lambda functions are all Runnables, composable via LCEL's | syntax with consistent streaming/async support."},

  {cat:"LangChain", q:"What is 'LangSmith' in the LangChain ecosystem?",
   opts:["A service for fine-tuning language models", "A platform for tracing and testing LLM apps", "A database for storing vectors and documents", "A shop for buying ready-made prompts"],
   ans:1, sol:"LangSmith is LangChain's LLMOps platform. It traces every component in a chain (prompt, LLM call, retrieval, tool use) with latency, token count, and cost. It supports creating evaluation datasets, running automated evals, and production monitoring — critical for debugging and improving RAG pipelines."},

  {cat:"LangChain", q:"What is the 'RetrievalQA' chain in LangChain?",
   opts:["It finds passages and returns them without an answer", "It finds passages and lets a model answer from them", "It trains a retriever on questions and answers", "It turns a question into SQL and runs the query"],
   ans:1, sol:"RetrievalQA = retriever + document combination (stuff/map_reduce/refine/map_rerank) + prompt + LLM. It's the classic RAG chain in LangChain. For production, LCEL-based implementations with create_retrieval_chain are now preferred for better streaming and observability."},

  {cat:"LangChain", q:"What is the 'stuff', 'map_reduce', and 'refine' document combination strategy in LangChain?",
   opts:["Three ways to keep documents in a cache", "Three ways to cut one long document into chunks", "Three ways to give many documents to a model", "Three ways to rank documents by relevance"],
   ans:2, sol:"Stuff: concatenate all docs into one context (simple, best for small sets). Map_reduce: LLM processes each doc separately, then combines summaries (parallelizable, good for many large docs). Refine: LLM iteratively incorporates each doc into a running answer (thorough but slow, O(n) LLM calls)."},

  {cat:"LangChain", q:"What is 'ConversationBufferMemory' vs 'ConversationSummaryMemory' in LangChain?",
   opts:["One keeps the full chat, the other a summary", "One keeps the questions, the other the answers", "One keeps a summary, the other the full chat", "One keeps the chat on disk, the other in memory"],
   ans:0, sol:"ConversationBufferMemory stores verbatim messages — simple but grows linearly (context overflow). ConversationSummaryMemory runs an LLM to summarize old messages, then injects the summary + recent messages — bounds context length at the cost of summarization latency and potential information loss."},

  {cat:"LangChain", q:"What is an 'AgentExecutor' in LangChain?",
   opts:["It runs the loop: call the model, run the tool, repeat", "It runs the model on the graphics card of the server", "It runs several agents next to each other in threads", "It runs the tests of an agent before it is deployed"],
   ans:0, sol:"AgentExecutor is the scaffolding that runs the agentic loop around a LangChain Agent. It handles: calling the LLM with the agent's prompt, parsing the Action/Action Input from the output, calling the appropriate tool, passing the Observation back to the LLM, and stopping when Action=FINAL ANSWER."},

  {cat:"LangChain", q:"What is a 'Tool' in LangChain agents?",
   opts:["A package that LangChain itself is built with", "A helper that formats the text of an answer", "A button in the interface with which the user starts the agent", "A function with a name and a description, for the agent"],
   ans:3, sol:"LangChain Tools have: name (used by LLM to select), description (prompt telling LLM when/how to use), and invoke function. Built-in tools include TavilySearch, PythonREPL, WikipediaQuery, SQLDatabaseTool. Custom tools are created with @tool decorator or Tool() wrapper."},

  {cat:"LangChain", q:"What is 'LangChain Hub' (formerly LangChainHub)?",
   opts:["A place to buy support from experts", "A place to host the code of LangChain", "A place to share and load prompts", "A place to download training data"],
   ans:2, sol:"LangChain Hub (hub.langchain.com) is a prompt registry for sharing and versioning prompts. You can pull community prompts with hub.pull('rlm/rag-prompt'), iterate on them in LangSmith, and push new versions. This enables collaborative prompt engineering across teams."},

  {cat:"LangChain", q:"What is 'MultiQueryRetriever' in LangChain?",
   opts:["It asks a question in several versions and joins the results", "It uses several embedding models for one question", "It returns texts, images and tables for one question", "It asks several databases the same question at once"],
   ans:0, sol:"MultiQueryRetriever generates 3–5 paraphrased versions of the query using an LLM, retrieves top-k for each, and deduplicates the union. This addresses the brittle single-query problem where poor query phrasing misses relevant documents — a simple but effective RAG improvement."},

  {cat:"LangChain", q:"What is the 'Ensemble Retriever' in LangChain?",
   opts:["It joins all databases of a company into one index", "It joins the results of several retrievers into one ranking", "It trains several small retrievers and keeps the best", "It joins the answers of several language models into one single answer"],
   ans:1, sol:"EnsembleRetriever takes multiple retrievers (e.g., BM25Retriever + VectorStoreRetriever), weights their results, and combines them via RRF. This provides hybrid search capability in LangChain without needing a native hybrid vector DB, significantly improving retrieval coverage."},

  {cat:"LangChain", q:"What is 'LangServe' in the LangChain ecosystem?",
   opts:["It turns chains into REST endpoints", "It spreads requests over several models", "It fine-tunes models on a server", "It watches servers and sends alarms"],
   ans:0, sol:"LangServe wraps any LCEL Runnable as a FastAPI server with one function call. It auto-generates /invoke, /stream, /batch REST endpoints with the correct input/output schema, a /playground UI for testing, and full streaming support — reducing production deployment friction."},

  {cat:"LangChain", q:"What is 'LangChain's OutputParser' and why is it important?",
   opts:["It saves the answers of a model for later use", "It turns the text of a model into structured data", "It turns structured data into a text for the model", "It splits a text into tokens before the call"],
   ans:1, sol:"Output parsers (PydanticOutputParser, JsonOutputParser, CommaSeparatedListOutputParser) convert unstructured LLM text into structured data. They typically include format_instructions (injected into the prompt to guide the LLM's output format) and a parse() method. Critical for reliable agent action parsing."},

  {cat:"LangChain", q:"What is 'LangGraph' and how does it differ from LangChain?",
   opts:["It stores the data of LangChain in the tables of a graph database", "It draws charts of the chains that you have built", "It builds workflows as graphs that can contain loops", "It is the new name of LangChain since version 1"],
   ans:2, sol:"LangGraph is built on LangChain but provides a graph execution model (DAG + cycles) rather than linear chains. Nodes are agent steps (LLM calls, tool executions). Edges define routing (conditional, fixed). State is persisted across nodes. This enables loops, branching, human checkpoints, and multi-agent workflows that LCEL chains can't express."},

  {cat:"LangChain", q:"What are 'callbacks' in LangChain and what are they used for?",
   opts:["Functions that call the user back by phone or mail", "Functions that receive webhooks from other services", "Functions that run again when a call has failed", "Functions that run at events, such as the start of a call"],
   ans:3, sol:"LangChain callbacks subscribe to events across the execution lifecycle. Built-in callbacks: StdOutCallbackHandler (console logging), LangSmithTracer (distributed tracing). Custom callbacks implement BaseCallbackHandler to e.g. stream tokens to a UI, log latencies, or capture intermediate outputs for debugging."},

  {cat:"LangChain", q:"What is 'create_react_agent' function in LangChain?",
   opts:["It builds a React component for a web page", "It builds a ReAct agent from a model and tools", "It builds an agent that learns from rewards", "It builds an interface for chatting with an agent"],
   ans:1, sol:"create_react_agent(llm, tools, prompt) creates a standard ReAct agent in LangChain. It composes the prompt with tool descriptions, wraps the LLM to parse Thought/Action/Action Input/Observation patterns, and returns a Runnable ready to be wrapped in AgentExecutor. Simpler than building agents from scratch."},

  {cat:"LangChain", q:"What is 'structured output' in LangChain and how is it achieved?",
   opts:["The answer is written with headings, lists and short paragraphs", "The answer is shown to the user as a table", "The answer has to follow a schema that you define", "The answer is saved in a relational database"],
   ans:2, sol:"llm.with_structured_output(PydanticModel) uses native function calling (OpenAI tools, Anthropic tools, Gemini response schema) to force the LLM to output valid JSON matching a Pydantic schema. This is far more reliable than asking the LLM to 'output JSON' in a prompt and manually parsing."},

  // ─── LANGGRAPH (Q161–180) ─────────────────────────────
  {cat:"LangGraph", q:"What is the core abstraction in LangGraph?",
   opts:["A tree in which each node is a prompt", "A graph whose nodes update a shared state", "A pipeline that runs once from start to end", "A queue that holds the calls to the model"],
   ans:1, sol:"LangGraph's core abstraction is a StateGraph: nodes are Python functions that read/write a shared TypedDict state; edges route between nodes (fixed or conditional); the graph compiles to a Runnable. Cycles are supported, enabling iterative agentic loops unlike LangChain's DAG-only chains."},

  {cat:"LangGraph", q:"What is 'state' in a LangGraph StateGraph?",
   opts:["A shared object that all nodes read and update", "A flag that says whether the graph is running", "A list of the nodes and how they are connected", "A set of hidden values in the model's layers"],
   ans:0, sol:"LangGraph state is a typed dictionary (e.g., TypedDict with 'messages', 'context', 'tool_calls' fields). Each node receives the current state, processes it, and returns a partial state update. The graph merges updates (using reducers like 'add' for message lists), creating a consistent shared memory across steps."},

  {cat:"LangGraph", q:"What is a 'conditional edge' in LangGraph?",
   opts:["A weight says how often the edge should be used", "A check stops the graph when the types of the state do not fit together", "A rule removes the edge after its first use", "A function looks at the state and chooses the next node"],
   ans:3, sol:"Conditional edges call a Python function (router) with the current state and return the name of the next node. This enables dynamic routing: checking if a tool call is needed, routing to error handling, implementing retry loops, or directing flow between specialized sub-agents based on state."},

  {cat:"LangGraph", q:"What is the '__END__' node in LangGraph?",
   opts:["Reaching it deletes the state and starts again", "Reaching it pauses the graph until a user answers", "Reaching it stops the graph and returns the state", "Reaching it saves the graph for the next version"],
   ans:2, sol:"Routing a conditional edge to END (from langgraph import END) terminates the graph. Typically the agent node checks: if the LLM's last message is a ToolCall → continue to tools node; if it's a regular response → route to END. This creates the standard 'agent → tools → agent → ... → END' agentic loop."},

  {cat:"LangGraph", q:"What is the 'ToolNode' in LangGraph?",
   opts:["It runs the tool calls that the model asked for", "It defines new tools while the graph is running", "It counts how often each of the tools is used", "It decides which user may use which of the tools"],
   ans:0, sol:"ToolNode automatically extracts tool_calls from the latest AIMessage, invokes each tool with its arguments, handles errors, and appends ToolMessages with results back to the state's messages list. It works with any LangChain-compatible tool and simplifies the tool execution node in agent graphs."},

  {cat:"LangGraph", q:"What is 'persistence' (checkpointing) in LangGraph?",
   opts:["Saving the weights of the model on disk when its training has ended", "Saving the drawing of the graph as an image file", "Saving all prompts in a repository with versions", "Saving the state after each step, so a run can go on later"],
   ans:3, sol:"LangGraph checkpointers (MemorySaver, SqliteSaver, PostgresSaver) save state after each node execution. This enables: resuming interrupted conversations (conversation history persistence), HITL breakpoints (interrupt before action, wait for human approval, resume), and debugging by replaying from any checkpoint."},

  {cat:"LangGraph", q:"What is a 'subgraph' in LangGraph and when would you use it?",
   opts:["A whole graph that is used as one node of another", "A part of the graph that is only used in tests", "A copy of the graph with fewer nodes, for speed", "A graph that shows only the nodes that failed"],
   ans:0, sol:"Subgraphs encapsulate complex logic (e.g., a full RAG pipeline or a specialized coding agent) as a reusable node. The parent graph invokes it as a black box. State can be shared partially (via state schema overlaps) or fully isolated. Essential for modular, maintainable multi-agent architectures."},

  {cat:"LangGraph", q:"What is 'human-in-the-loop' (HITL) in LangGraph?",
   opts:["The model learns from the ratings of many people", "The graph pauses until a person approves or edits", "The user sees each step of the graph on the screen", "The graph has a node that pretends to be a person"],
   ans:1, sol:"HITL in LangGraph uses breakpoints: compile the graph with interrupt_before=['node_name'] to pause before that node. The graph's thread persists in the checkpointer. A human can inspect state, modify it if needed, then call graph.invoke(None, config) to resume — perfect for reviewing agent tool calls before execution."},

  {cat:"LangGraph", q:"What is 'multi-agent' architecture in LangGraph?",
   opts:["Several specialists, directed by a supervisor", "Several users, who talk to the same agent", "Several models, trained on the same data", "Several copies of one agent, so that the work is done faster"],
   ans:0, sol:"LangGraph multi-agent systems use a supervisor graph that calls specialized sub-agents (researcher, coder, writer). Patterns include: supervisor (central coordinator), swarm (peer-to-peer communication), pipeline (sequential handoffs), or hierarchical (supervisors of supervisors). Each sub-agent can have its own LLM, tools, and state."},

  {cat:"LangGraph", q:"What is the 'messages' key convention in LangGraph state?",
   opts:["It holds the last message only, to save tokens", "It holds the error messages of failed nodes", "It collects the chat, and new messages are added", "It holds the format in which the messages are shown to the user"],
   ans:2, sol:"By convention, LangGraph agent state includes a messages: Annotated[List[BaseMessage], add_messages] field. The add_messages reducer appends new messages without replacing old ones. This accumulates the full conversation thread — human inputs, LLM responses, tool calls, and tool results — as the agent progresses."},

  {cat:"LangGraph", q:"What is 'thread_id' in LangGraph's checkpointing system?",
   opts:["It names the Python thread that runs the graph", "It numbers the nodes in the order they run", "It separates the saved states of conversations", "It marks each single call to the model"],
   ans:2, sol:"When invoking a LangGraph with a checkpointer, you pass config={'configurable': {'thread_id': 'user-123'}}. The checkpointer scopes all state saves to this thread_id, enabling independent conversation histories for different users or sessions — essential for multi-user applications."},

  {cat:"LangGraph", q:"What is 'streaming' in LangGraph and what modes does it support?",
   opts:["Sending the graph to another server for execution", "Sending the final state when the graph has stopped", "Sending data from Kafka into the nodes of a graph", "Sending results while the graph is still running"],
   ans:3, sol:"LangGraph supports graph.stream(input, mode='updates') or astream_events for fine-grained streaming. Modes: 'values' emits full state per step; 'updates' emits only changed state; 'messages' streams individual LLM tokens as they generate; 'events' gives SSE-compatible JSON events for frontend consumption."},

  {cat:"LangGraph", q:"What is the 'ReAct agent' pattern in LangGraph and how is it implemented?",
   opts:["One node that waits for events from outside", "One node that is trained with rewards", "A planner node and a writer node that take turns", "A model node and a tool node that take turns"],
   ans:3, sol:"LangGraph ReAct: compile(StateGraph → agent_node → [conditional] → tools_node → [back to agent]). Agent node calls LLM; if response has tool_calls → route to tools; ToolNode executes them, appends ToolMessages → back to agent. This loop repeats until the agent's response has no tool calls → END."},

  {cat:"LangGraph", q:"What is the 'Command' primitive in LangGraph?",
   opts:["A user types a command that changes the graph", "A node returns new state and the next node together", "A node starts a program on the command line", "A developer starts the graph from the terminal"],
   ans:1, sol:"Command(update={'key': value}, goto='node_name') allows a node to simultaneously update state and specify the next node dynamically. This is more expressive than conditional edges alone — useful when the routing decision depends on data computed within the node function itself."},

  {cat:"LangGraph", q:"What is the 'LangGraph Platform' (formerly LangGraph Cloud)?",
   opts:["A service that stores the files of a project and their versions", "A service that only shows the logs of agents", "A service that rents out graphics cards", "A service that runs and scales LangGraph agents"],
   ans:3, sol:"LangGraph Platform (cloud.langchain.com) handles production deployment: managed Postgres checkpointers for state persistence, auto-scaling compute, a REST API for invoking agents, SSE streaming endpoints, background task support, scheduled runs, and LangGraph Studio for visual graph inspection and debugging."},

  {cat:"LangGraph", q:"What is 'LangGraph Studio' and what can developers do with it?",
   opts:["Watching, changing and replaying runs in a visual tool", "Recording and editing the spoken answers of a model", "Writing and comparing prompts for simple chains", "Generating the code of a graph from a description"],
   ans:0, sol:"LangGraph Studio (desktop app + cloud) renders the agent graph visually, shows which node is executing, displays the state at each step, and allows interactive debugging. Developers can pause execution, edit state, and resume — making it significantly easier to debug complex multi-agent workflows than reading logs."},

  {cat:"LangGraph", q:"What is 'map-reduce' pattern in LangGraph?",
   opts:["Work is sent to a Hadoop cluster and brought back", "The state is made smaller after each of the steps", "The documents are sorted before they are used", "Work is split into parallel branches, then joined"],
   ans:3, sol:"LangGraph's Send() primitive enables dynamic parallelism. A node can emit multiple Send('worker_node', state_for_item) objects (one per item), spawning parallel subgraph executions. A subsequent 'reducer' node waits for all parallel branches and merges their results — ideal for processing document sets or research subtasks concurrently."},

  {cat:"LangGraph", q:"What is 'time travel' in LangGraph?",
   opts:["Working with data that has a date or a time", "Going back to an earlier checkpoint and running from there", "Understanding words like “yesterday” or “next week” in the question of a user", "Starting a graph at a certain time of the day"],
   ans:1, sol:"LangGraph's time travel uses checkpointers to list all past states for a thread and replay execution from any of them. graph.invoke(None, config={'checkpoint_id': past_id}) re-runs from that checkpoint. This enables debugging 'what if the agent had made a different decision at step 3?' by forking at that state."},

  {cat:"LangGraph", q:"How does LangGraph handle errors and retries in agentic workflows?",
   opts:["The whole run starts again from the first node each time", "Errors are ignored, and the graph goes on without the node", "Nodes can be retried, and a run can resume from a checkpoint", "The graph stops for ever and has to be built again"],
   ans:2, sol:"LangGraph error handling: nodes can raise exceptions (routed to error handler nodes via conditional edges), RetryPolicy wraps nodes with configurable retry logic, and checkpointing means failures don't lose progress. This makes long-running agents fault-tolerant — resuming from the last checkpoint rather than restarting from scratch."},

  // ─── SYSTEM DESIGN (Q181–200) ─────────────────────────
  {cat:"System Design", q:"What are the key components of a production-grade RAG system architecture?",
   opts:["Ingestion, vector store, search, reranking, model, monitoring", "A script that sends each question to a search engine", "A fine-tuned model and a database with its training data", "A model with a very long context and a folder in which all documents are stored"],
   ans:0, sol:"Production RAG: (1) Ingestion: parse, chunk, embed, upsert to vector DB. (2) Retrieval: query embedding, hybrid ANN+BM25 search, metadata filter, reranking. (3) Generation: context stuffing, LLM call, output parsing. (4) Infrastructure: semantic cache, rate limiting, auth, async queues. (5) Ops: LangSmith traces, RAGAS evals, Prometheus metrics."},

  {cat:"System Design", q:"How would you design a scalable document ingestion pipeline for a RAG system?",
   opts:["A form in which people paste the documents", "A queue, workers for each step, and safe repeats", "One script that loads all documents in a loop", "One large table with the full text of all documents"],
   ans:1, sol:"Scalable ingestion: message queue (Kafka/SQS) decouples upload from processing; workers parse diverse formats (PDF, DOCX, HTML) with Unstructured.io; recursive chunking with overlap; batched embedding (GPU inference server, e.g., TEI); parallel upserts to vector DB. Idempotency (hash-based dedup), DLQ for failures, and incremental updates for changed docs."},

  {cat:"System Design", q:"What is the 'RAG vs Fine-tuning vs Both' decision framework?",
   opts:["Fine-tuning in all cases, because it always gives the best answers", "RAG in all cases, because it is always the cheapest way to start", "RAG for facts that change, fine-tuning for style, or both together", "Fine-tuning for facts that change, RAG for the style of answers"],
   ans:2, sol:"Decision framework: RAG = dynamic knowledge, freshness, citations, large corpus, no retraining cost. Fine-tuning = consistent tone/format, complex domain reasoning, task-specific behavior, fast inference (no retrieval overhead). Both = fine-tune for behavior + RAG for knowledge (e.g., fine-tuned medical LLM + clinical trial RAG). Cost, latency, and update frequency guide the choice."},

  {cat:"System Design", q:"How would you implement multi-tenancy in a vector database for a SaaS RAG product?",
   opts:["One shared collection in which each user sees everything", "One shared collection, with a prompt that hides other tenants", "Separate namespaces, or a tenant filter that is always set", "One server for each question, which is deleted afterwards"],
   ans:2, sol:"Multi-tenancy strategies: Collection-per-tenant (Pinecone namespaces, Qdrant collections) gives strong isolation but high management overhead. Metadata filtering (tenant_id field, always-filtered queries) is efficient for 100s of tenants with proper index support. Row-level security + application-layer enforcement needed for strict compliance (SOC2, HIPAA). Also consider data residency requirements."},

  {cat:"System Design", q:"What are key latency optimization strategies for LLM-based applications?",
   opts:["A faster database, as the model has little effect", "Smaller models, caching, streaming and faster search", "The largest model, because it needs fewer questions", "More graphics cards, without changing anything else"],
   ans:1, sol:"Latency stack: (1) Semantic cache (GPTCache) — cache similar queries. (2) Streaming — reduce time-to-first-token. (3) Async retrieval + generation pipeline. (4) Model selection — route simple queries to smaller models. (5) Speculative decoding. (6) Retrieval: HNSW ef_search tuning, metadata pre-filtering. (7) Prompt compression (LLMLingua). (8) CDN-edge inference for low-latency regions."},

  {cat:"System Design", q:"How do you evaluate a RAG pipeline end-to-end?",
   opts:["Measure the search and the answer, on a fixed set of questions", "Check that each question gets an answer and that no request ends with an error", "Measure the answer only, since the search is not visible", "Ask some users now and then whether they are satisfied"],
   ans:0, sol:"RAGAS framework: Faithfulness (are claims in the answer supported by retrieved context?), Answer Relevance (is the answer relevant to the question?), Context Precision (are retrieved chunks actually useful?), Context Recall (are all relevant chunks retrieved?). Beyond RAGAS: create golden datasets from expert QA pairs, run evals on every PR, monitor production via LangSmith traces."},

  {cat:"System Design", q:"What is an 'agent gateway' pattern in multi-agent system design?",
   opts:["One firewall that keeps agents off the internet", "One entrance that routes, checks and limits requests", "One shared database in which all of the agents store their data", "One agent that does the work of all the others"],
   ans:1, sol:"An agent gateway (similar to API gateway but for agents) handles: routing (classify request → route to specialist agent), auth/authz, rate limiting per user/tenant, cost allocation per agent, fallback logic, response caching, and unified logging. Enables a single user-facing endpoint that orchestrates many backend specialized agents."},

  {cat:"System Design", q:"How would you handle 'context window management' for a long-running agent?",
   opts:["Summarize old turns and look up what is needed", "Start a new agent as soon as the context is full", "Delete the system prompt to make space for the chat", "Take the model with the largest context window"],
   ans:0, sol:"Context management for long agents: (1) Rolling buffer: keep last N messages. (2) Summarization: LLM compresses old turns into a running summary. (3) Semantic memory: embed all past interactions in a vector DB, retrieve relevant ones for each new query. (4) Hierarchical (Buffer → Summary → Vector): combines all three. LangGraph makes this manageable through state reducers and custom memory nodes."},

  {cat:"System Design", q:"What is 'observability' for LLM/agentic systems and what should you monitor?",
   opts:["The response time of the API, and nothing else", "The temperature and the load of the graphics cards", "The number of calls to the model for each day", "Traces of each call, plus cost, speed and quality"],
   ans:3, sol:"LLM Observability stack: Traces (LangSmith/Langfuse): every LLM call, retrieval step, tool call with inputs/outputs/latencies. Metrics: tokens used, costs, error rates, cache hit rates. Evals: automated quality scoring (RAGAS) on sampled production queries. Alerts: latency spikes, cost anomalies, error rate increases, quality degradation. Production debugging requires replay from traces."},

  {cat:"System Design", q:"How would you architect a 'code generation' agentic system?",
   opts:["Write all code in one answer and give it to the user", "Put the whole repository into the prompt and ask once", "Plan, write, run the tests, fix, and repeat within limits", "Complete each line of code while the user is typing"],
   ans:2, sol:"Production code generation agent: planner (decompose task) → coder (uses FileRead/Write tools, web search for docs) → test runner (Docker-sandboxed execution) → debugger (error analysis + fix loop) → reviewer (linting, security scan). Each agent is a specialized LangGraph subgraph. The supervisor orchestrates the loop with human checkpoint before final commit."},

  {cat:"System Design", q:"What is 'agentic AI security' and what are the main threat vectors?",
   opts:["Slow answers, high costs, and long contexts", "Wrong facts, bad grammar, and an impolite tone", "Weak passwords, open network ports, and old certificates on the server", "Injected instructions, too many rights, and leaked data"],
   ans:3, sol:"Agentic security requires: (1) Principle of least privilege — agents only get tools/permissions they need. (2) Input sanitization — validate all retrieved/external content before injection into context. (3) Output guardrails — classify/filter agent outputs. (4) Audit logging — immutable log of all actions taken. (5) Sandboxed execution — code tools run in isolated containers. (6) HITL for irreversible actions."},

  {cat:"System Design", q:"How would you design a 'feedback loop' for continuously improving a RAG system?",
   opts:["Leave the system as it is once it works well", "Change the model each month and hope for the best", "Log, collect feedback, test each change, and compare", "Read all conversations by hand and take notes"],
   ans:2, sol:"RAG improvement loop: collect production data (queries + feedback) → annotate a golden eval set → run RAGAS/custom evals → identify failure modes (retrieval miss? hallucination? bad chunks?) → iterate: adjust chunking strategy, try different embeddings, add query rewriting, tune reranker → A/B test in shadow mode → deploy if metrics improve → repeat. LangSmith's annotation queues automate much of this."}
]