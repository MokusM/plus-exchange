<script setup>
import { steps } from '~/constants/steps';
import { useLanguage } from '~/composables/useLanguage';

const text = useLanguage().localize(steps);

useHead({ title: () => text.value.pageTitles.home });
</script>

<template>
	<MainScreen />
	<AdvancedSection />
	<FaqSection />
</template>
