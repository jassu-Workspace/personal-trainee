const fs = require('fs');
const path = require('path');

const projectRoot = path.join(__dirname);
const featuresDir = path.join(projectRoot, 'features');
const appDir = path.join(projectRoot, 'src', 'app');

const domains = {
  auth: [
    { file: 'sign-in.tsx', component: 'SignInScreen' },
    { file: 'sign-up.tsx', component: 'SignUpScreen' },
    { file: 'reset-password.tsx', component: 'ResetPasswordScreen' },
    { file: 'set-username.tsx', component: 'SetUsernameScreen' },
  ],
  workouts: [
    { file: 'workouts.tsx', component: 'WorkoutsScreen' },
    { file: 'exercise-detail.tsx', component: 'ExerciseDetailScreen' },
    { file: 'active-workout.tsx', component: 'ActiveWorkoutScreen' },
  ],
  nutrition: [
    { file: 'nutrition.tsx', component: 'NutritionScreen' },
  ],
  leaderboard: [
    { file: 'leaderboards.tsx', component: 'LeaderboardScreen' },
  ],
  payments: [
    { file: 'unlock-pro.tsx', component: 'UnlockProScreen' },
    { file: 'secure-checkout.tsx', component: 'SecureCheckoutScreen' },
    { file: 'manage-subscription.tsx', component: 'ManageSubscriptionScreen' },
    { file: 'payment-success.tsx', component: 'PaymentSuccessScreen' },
    { file: 'subscription-cancelled.tsx', component: 'SubscriptionCancelledScreen' },
  ],
  legal: [
    { file: 'about.tsx', component: 'AboutScreen' },
    { file: 'faq.tsx', component: 'FaqScreen' },
    { file: 'privacy-policy.tsx', component: 'PrivacyPolicyScreen' },
    { file: 'terms-conditions.tsx', component: 'TermsConditionsScreen' },
  ],
  dashboard: [
    { file: 'index.tsx', component: 'DashboardScreen' },
    { file: 'whats-new.tsx', component: 'WhatsNewScreen' },
  ],
  onboarding: [
    { file: 'onboarding.tsx', component: 'OnboardingScreen' },
    { file: 'questionnaire.tsx', component: 'QuestionnaireScreen' },
  ]
};

// Create root features directory
if (!fs.existsSync(featuresDir)) {
  fs.mkdirSync(featuresDir, { recursive: true });
}

Object.keys(domains).forEach(domain => {
  console.log(`Setting up domain: ${domain}`);
  
  const domainDir = path.join(featuresDir, domain);
  const frontendScreensDir = path.join(domainDir, 'frontend', 'screens');
  
  // Create DDD folders
  ['frontend/screens', 'frontend/components', 'frontend/api', 'backend', 'database', 'ml'].forEach(subDir => {
    fs.mkdirSync(path.join(domainDir, subDir), { recursive: true });
  });

  // Move files and create paper-thin router
  domains[domain].forEach(screen => {
    const oldPath = path.join(appDir, screen.file);
    const newPath = path.join(frontendScreensDir, screen.file);
    
    if (fs.existsSync(oldPath)) {
      // 1. Read existing content and move it
      const content = fs.readFileSync(oldPath, 'utf8');
      fs.writeFileSync(newPath, content);
      
      // 2. Replace src/app/ file with a paper-thin exporter
      const routerExport = `export { default } from '../../features/${domain}/frontend/screens/${screen.file.replace('.tsx', '')}';\n`;
      fs.writeFileSync(oldPath, routerExport);
      console.log(`  Migrated ${screen.file} -> features/${domain}/frontend/screens/`);
    } else {
      console.log(`  Skipped ${screen.file} (Not found)`);
    }
  });
});

console.log("Domain-Driven Restructuring Complete!");
