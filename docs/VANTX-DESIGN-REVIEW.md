# Homepage transformation — draft review

Initial homepage only. Products vs Solutions, Optimize explicitly in development. Legacy service pages remain intact. No new dependencies, logo assets, fonts, payment or deployment changes.

Static checks: original logo picture markup preserved; bilingual translation keys present; compatibility anchors preserved; primary CTAs use existing Calendly or email; no test checkout on homepage; no fabricated metrics.

Before release: render at 360/390/768/1024/1440px in both languages and supported themes; verify mobile nav, language toggle, keyboard, links, Calendly, no-JS fallback, contrast and overflow. Run Lighthouse and axe. Review legacy service checkout URLs and claims, mission page, metadata/social image, llms.txt and legal content separately. Confirm commercial offering and availability. Verify logo diff and approve deployment explicitly.

Third-party skills in skills-lock.json are recorded, not installed or executed by this change. The two project-owned Claude Code skills are included.
