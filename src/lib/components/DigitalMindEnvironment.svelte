<div class="environment" aria-hidden="true">
  <div class="ambient" data-mind-light></div>
  <svg
    class="schematic"
    data-mind-engineering
    viewBox="0 0 1000 620"
    preserveAspectRatio="xMidYMid slice"
  >
    <path
      d="M36 212H124L169 167H305L342 204H395 M0 436H104L152 388H240L282 430H410 M1000 106H895L852 149H745L704 190H613 M1000 520H879L817 458H722L659 395H603 M500 0V100 M500 520V620"
    />
    <path
      class="guides"
      d="M68 82H932V538H68ZM68 310H932 M500 82V538 M224 82V538 M776 82V538"
    />
    <g class="nodes">
      <circle cx="169" cy="167" r="4" />
      <circle cx="282" cy="430" r="4" />
      <circle cx="704" cy="190" r="4" />
      <circle cx="817" cy="458" r="4" />
    </g>
  </svg>
  <div class="knowledge" data-mind-knowledge>
    <code>λ / 01<br />def compose(parts):</code>
    <code>x: 08 · y: 21<br />const pipeline = [];</code>
    <code>x: −12 · y: 34<br />SELECT id FROM nodes;</code>
    <code>tty / 04<br />$ uname -s</code>
  </div>
  <svg class="core" data-mind-core viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="89" stroke-dasharray="3 6" />
    <circle cx="100" cy="100" r="76" opacity=".45" />
    <circle cx="100" cy="100" r="64" />
    <path
      d="M100 52l42 24v48l-42 24-42-24V76z M100 71l25 14v30l-25 14-25-14V85z M100 11v25m0 128v25M11 100h25m128 0h25"
    />
    <circle cx="100" cy="100" r="6" class="nodes" />
  </svg>
</div>

<style>
  .environment {
    position: absolute;
    inset: 0;
    overflow: clip;
    pointer-events: none;
    color: var(--cyber-cyan);
  }

  .ambient,
  .schematic,
  .knowledge {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .ambient {
    background:
      radial-gradient(
        ellipse at 50% 43%,
        rgb(0 215 255 / 23%),
        transparent 30%
      ),
      radial-gradient(ellipse at 50% 53%, rgb(0 91 255 / 22%), transparent 68%);
    opacity: 0.65;
  }

  .schematic {
    fill: none;
    stroke: currentColor;
    opacity: 0.19;
    background:
      repeating-linear-gradient(90deg, #54dcff15 0 1px, transparent 1px 32px),
      repeating-linear-gradient(0deg, #54dcff15 0 1px, transparent 1px 32px);
    mask-image: radial-gradient(ellipse, black 15%, transparent 75%);
  }

  .guides {
    stroke-dasharray: 2 8;
    opacity: 0.6;
  }

  .nodes {
    fill: currentColor;
  }

  .knowledge {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-content: space-between;
    gap: 1rem;
    padding: 5% 9%;
    font: 0.7rem/1.5 var(--font-technical);
    opacity: 0.34;
  }

  .knowledge code:nth-child(even) {
    text-align: end;
  }

  .core {
    position: absolute;
    top: calc(50% - var(--portrait-width) * 0.08);
    left: 50%;
    translate: -50% -50%;
    width: calc(var(--portrait-width) * 0.62);
    fill: none;
    stroke: currentColor;
    opacity: 0;
    background: radial-gradient(circle, #09d8fb38, transparent 66%);
  }

  @media (max-width: 899px) {
    .knowledge {
      display: none;
    }
  }

  :global([data-layout='vertical']) .environment {
    height: auto;
    bottom: auto;
    aspect-ratio: 1;
  }

  :global([data-layout='vertical']) .schematic,
  :global([data-layout='vertical']) .knowledge {
    display: none;
  }
</style>
