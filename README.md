[![Kotha Sri Suhas · Software engineer working on backend systems and applied AI · Open portfolio](./banner.jpg)](https://ksrisuhas.vercel.app/)

<p align="center">
  <a href="https://ksrisuhas.vercel.app/"><strong>ksrisuhas.vercel.app ↗</strong></a> &nbsp; · &nbsp;
  <a href="https://ksrisuhas.vercel.app/Kotha_Sri_Suhas_Resume.pdf"><strong>Résumé</strong></a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/suhas-kotha/">LinkedIn</a> &nbsp; · &nbsp;
  <a href="mailto:suhaskotha2005@gmail.com">Email</a>
</p>

I’m **Suhas**, a final-year computer science student at **GITAM University** in Visakhapatnam. I build search tools for developers and backend services in Python and Java. I’m open to **software engineering internships and 2027 graduate roles**.

**9.69/10 CGPA** · Top 10 in CSE · AI/ML lead at ACM GITAM · <!-- solves -->[513 LeetCode problems](https://leetcode.com/u/GV2023000519/), including 77 Hard<!-- end solves -->

## How do you find a fix you can’t name?

During my **AI software engineering internship at CXR**, I built a [Unity Editor extension](https://github.com/ksrisuhas/CXR_AI) that lets developers search in their own words. A question like *“Why did my material turn pink?”* can surface a teammate’s shader fix alongside the relevant manual page.

[![The Unity extension searches team fixes and documentation separately, merges the ranked results and sends the best matches to a local model.](./retrieval.svg)](https://github.com/ksrisuhas/CXR_AI/blob/master/Backend/main.py#L138-L265)

A two-line fix and a manual page can have very different similarity scores. I use pgvector to rank each collection separately, then merge the results by position in FastAPI. If the evidence is too weak, the API leaves the source list empty.

[See the ranking code](https://github.com/ksrisuhas/CXR_AI/blob/master/Backend/rag_response_engine/rag/retrieval.py#L4-L25) · [Inspect the evidence check](https://github.com/ksrisuhas/CXR_AI/blob/master/Backend/main.py#L249-L265) · [Try the walkthrough](https://ksrisuhas.vercel.app/#projects)

## Selected projects

### [MatchMind AI](https://github.com/ksrisuhas/MatchMind-AI) · Cricket analysis

An early version sent only the first five batters to the model. That left out the top scorer in a test chase where the sixth batter made **65 runs**. I added a regression test for that case. Python calculates the match figures, and each specialist’s analysis links back to the scorecard.

[Read a sample report](https://github.com/ksrisuhas/MatchMind-AI/blob/main/docs/examples/report.md) · [Explore the tests](https://github.com/ksrisuhas/MatchMind-AI/blob/main/docs/evaluation.md) · [See how agents handle timeouts](https://github.com/ksrisuhas/MatchMind-AI/blob/main/orchestrator/agent_manager.py#L58-L90)

### [CrisisSync](https://github.com/ksrisuhas/Crisis-Sync) · Real-time incident response

Hotel staff report a leak, the security team assigns a responder, and both can follow the repair across connected dashboards. The Node.js API [validates updates and restricts deletion to admins](https://github.com/ksrisuhas/Crisis-Sync/blob/main/backend/src/routes/incidentRoutes.js#L41-L64). Socket.IO keeps the dashboards in sync.

### [Payment API](https://github.com/ksrisuhas/payment-api) · Java and Spring Boot

I built a banking simulation to explore how an API handles transfers between accounts. The [REST endpoints](https://github.com/ksrisuhas/payment-api#readme) cover account creation, transfer validation and transaction history in MySQL.

---

I also teach and write. At **CHITTI**, I wrote **12+ learning modules and 20+ tutorials** for GITAM students. Today I lead AI and machine learning activities for our ACM chapter.

[**Explore my portfolio →**](https://ksrisuhas.vercel.app/) &nbsp; · &nbsp; [Get in touch](mailto:suhaskotha2005@gmail.com)
