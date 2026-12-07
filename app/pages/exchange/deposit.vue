<script setup>
import { steps } from '~/constants/steps';
import { useLanguage } from '~/composables/useLanguage';

const text = useLanguage().localize(steps);

definePageMeta({ titleKey: 'deposit' });
</script>

<template>
	<StepsSection :active="1" :crumbs="text.breadcrumbs.exchange">
		<StepDeposit />
	</StepsSection>
	<FaqSection />
</template>
