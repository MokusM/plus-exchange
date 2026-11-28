<script setup>
import { breadcrumbs } from '~/constants/steps';

useHead({ title: 'Очікування депозиту' });
</script>

<template>
	<StepsSection :active="1" :crumbs="breadcrumbs.exchange">
		<StepDeposit />
	</StepsSection>
	<FaqSection />
</template>
