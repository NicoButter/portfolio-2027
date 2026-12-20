<script lang="ts">
  import { content, defaultLocale } from './lib/data/content';
  import HomeSection from './lib/sections/HomeSection.svelte';
  import AboutSection from './lib/sections/AboutSection.svelte';
  import SkillsSection from './lib/sections/SkillsSection.svelte';
  import DevelopmentsSection from './lib/sections/DevelopmentsSection.svelte';
  import LabSection from './lib/sections/LabSection.svelte';
  import ContactSection from './lib/sections/ContactSection.svelte';
</script>

<svelte:head>
  <meta name="description" content={content[defaultLocale].metaDescription} />
</svelte:head>

<main>
  <HomeSection />
  <AboutSection />
  <SkillsSection />
  <DevelopmentsSection />
  <LabSection />
  <ContactSection />
</main>
