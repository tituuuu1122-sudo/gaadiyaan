const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// rudimentary dotenv parser
const envPath = path.resolve(__dirname, '.env.local');
let envContent;
try {
  envContent = fs.readFileSync(envPath, 'utf8');
} catch (err) {
  console.error("Could not read .env.local file");
  process.exit(1);
}

const env = {};
envContent.split('\n').forEach(line => {
  const match = line.match(/^([^#\s][^=]+)=(.*)$/);
  if (match) env[match[1].trim()] = match[2].trim().replace(/^['"](.*)['"]$/, '$1');
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing Supabase URL or Service Key");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createAdmin() {
  const email = env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@gaadiyaan.com';
  const password = 'GaadiyaanAdmin2026!'; // Generated secure password

  console.log(`Attempting to create admin user: ${email}...`);

  const { data, error } = await supabase.auth.admin.createUser({
    email: email,
    password: password,
    email_confirm: true
  });

  if (error) {
    if (error.message.includes('already been registered') || error.message.includes('already exists')) {
      console.log(`\nThe user ${email} already exists in your Supabase project.`);
    } else {
      console.error("\nError creating user:", error.message);
    }
  } else {
    console.log("\nSuccess! Admin user created.");
    console.log("Email:", email);
    console.log("Password:", password);
  }
}

createAdmin();
