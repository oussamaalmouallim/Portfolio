import { motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Mountain, TrendingUp } from "lucide-react";
import { MagicCard } from "../lightswind/magic-card";
import TerminalCard from "../lightswind/terminal-card";
import { GITHUB_URL } from "../../data/contact";

type Challenge = {
  title: string;
  origin: string;
  summary: string;
  done: string[];
  stack: string[];
  repo: string;
  /** Ce que tape le terminal : les vraies commandes et les vrais scénarios du dépôt. */
  terminal: string;
};

const challenges: Challenge[] = [
  {
    title: "TS Coding Challenge",
    origin: "Coding challenge by the Swiss Digital Assets Institute",
    summary:
      "A blockchain challenge on the Hedera network: the test scenarios are written, the TypeScript behind them is not. The job is to make them run without touching a single test.",
    done: [
      "Implemented the Cucumber step definitions with the Hedera SDK",
      "Consensus service: topics, published messages, threshold keys",
      "Token service: mintable and fixed-supply tokens, transfers, multi-party transactions",
    ],
    stack: ["TypeScript", "Hedera SDK", "Cucumber", "Gherkin", "BDD"],
    repo: `${GITHUB_URL}/ts-coding-challenge`,
    terminal: `$ yarn install
$ yarn test

Feature: Use Cases for the consensus service and Threshold keys
  Scenario: Create a topic and publish a message

Feature: Token Service Use Cases
  Scenario: Transfer tokens between 2 accounts`,
  },
];

export const TechChallengesSection = () => {
  return (
    <section id="challenges" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-extrabold uppercase tracking-widest text-primary mb-5 shadow-sm">
          <TrendingUp className="w-3.5 h-3.5" /> Continuous improvement
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Technical <span className="text-gradient-primary">Challenges</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Not client work — the problems I take on to learn a new stack, sharpen my skills and
          contribute to code I did not start.
        </p>
      </motion.div>

      <div className="space-y-6">
        {challenges.map((challenge) => (
          <motion.div
            key={challenge.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.15 }}
          >
            <MagicCard
              className="p-6 md:p-10 rounded-[2.25rem] border border-border/80 bg-card/80"
              gradientSize={360}
              gradientColor="rgba(139, 92, 246, 0.12)"
              gradientFrom="#8b5cf6"
              gradientTo="#38bdf8"
            >
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-center">
                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                      <Mountain className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground">
                        {challenge.origin}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground mt-1 leading-tight">
                        {challenge.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{challenge.summary}</p>

                  <ul className="space-y-2.5">
                    {challenge.done.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                        <span className="w-5 h-5 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {challenge.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-foreground/5 border border-foreground/10 text-[11px] font-semibold text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={challenge.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:shadow-[0_0_30px_rgba(139,92,246,0.45)] hover:-translate-y-0.5 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <TerminalCard
                  title="ts-coding-challenge"
                  command={challenge.terminal}
                  className="w-full shadow-2xl"
                />
              </div>
            </MagicCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechChallengesSection;
