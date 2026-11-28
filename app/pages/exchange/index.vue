<script setup>
import { steps } from '~/constants/steps';
import { useLanguage } from '~/composables/useLanguage';

const text = useLanguage().localize(steps);

useHead({ title: () => text.value.pageTitles.details });
</script>

<template>
	<StepsSection :active="0" :crumbs="text.breadcrumbs.exchange">
		<StepDetails />
	</StepsSection>
	<FaqSection />
</template>
