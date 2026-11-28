<script setup>
import { steps } from '~/constants/steps';
import { useLanguage } from '~/composables/useLanguage';

const text = useLanguage().localize(steps);

useHead({ title: () => text.value.pageTitles.deposit });
</script>

<template>
	<StepsSection :active="1" :crumbs="text.breadcrumbs.exchange">
		<StepDeposit />
	</StepsSection>
	<FaqSection />
</template>
