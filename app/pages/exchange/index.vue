<script setup>
import { breadcrumbs } from '~/constants/steps';

useHead({ title: 'Обмін' });
</script>

<template>
	<StepsSection :active="0" :crumbs="breadcrumbs.exchange">
		<StepDetails />
	</StepsSection>
	<FaqSection />
</template>
