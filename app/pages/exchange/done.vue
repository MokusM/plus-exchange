<script setup>
import { steps } from '~/constants/steps';
import { useLanguage } from '~/composables/useLanguage';

const text = useLanguage().localize(steps);

useHead({ title: () => text.value.pageTitles.done });
</script>

<template>
	<StepsSection :active="4" :crumbs="text.breadcrumbs.done">
		<StepDone />
	</StepsSection>
	<FaqSection />
</template>
