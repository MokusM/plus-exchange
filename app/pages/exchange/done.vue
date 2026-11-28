<script setup>
import { breadcrumbs } from '~/constants/steps';

useHead({ title: 'Обмін виконано' });
</script>

<template>
	<StepsSection :active="4" :crumbs="breadcrumbs.done">
		<StepDone />
	</StepsSection>
	<FaqSection />
</template>
