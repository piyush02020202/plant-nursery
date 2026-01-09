# Action Items: Security Checklist

## ✅ Already Secured
- [x] `.env` file is in `.gitignore` - protected from commits
- [x] `.env.example` uses placeholder values - safe to share
- [x] MongoDB credentials NOT in git history
- [x] API keys NOT exposed in code

## 🔒 IMMEDIATE ACTION REQUIRED (Do This Now!)

### 1. Reset Your MongoDB Password
**This is CRITICAL - assume the password was exposed**

1. Log into [MongoDB Atlas](https://cloud.mongodb.com)
2. Navigate to **Security → Database Access**
3. Find user `plantnursery`
4. Click **Edit** → **Edit Password**
5. Generate new password (use auto-generated option)
6. Copy new password
7. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://plantnursery:NEW_PASSWORD@cluster0.xxxxx.mongodb.net/plant-nursery?retryWrites=true&w=majority
   ```
8. Test connection locally to verify

### 2. Reset Razorpay Keys (if exposed)
1. Log into [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Go to **Settings → API Keys**
3. Regenerate both Key ID and Key Secret
4. Update `.env` file with new keys

### 3. Configure GitHub Secret Scanning
1. Go to Repository Settings → **Security & analysis**
2. Enable:
   - [x] **Secret scanning** (Shows if secrets are found)
   - [x] **Push protection** (Blocks commits with secrets)
3. Add custom patterns:
   - `mongodb\+srv://.*:.*@`
   - `RAZORPAY_KEY_SECRET=.+`

### 4. Setup Pre-commit Hook (Prevent Future Leaks)
```bash
npm install --save-dev husky lint-staged git-secrets

npx husky install
npx husky add .husky/pre-commit 'git secrets --pre_commit_hook -- $@'
```

### 5. Verify No Secrets in History
```bash
# Check if real MongoDB URI is in git history
git log -p | grep -i "mongodb+srv://" | grep -v "PASSWORD\|USERNAME"

# Should return nothing if credentials aren't exposed
```

## ⚠️ Vercel Configuration
When deploying to Vercel:
1. **Never set secrets in `vercel.json`**
2. Always use Vercel Dashboard:
   - Settings → Environment Variables
   - Add each variable from `.env.example`
   - Use production credentials there

## 📝 Going Forward
- Never commit `.env` files
- Review git status before pushing
- Use `git-secrets` to prevent commits with secrets
- Rotate keys quarterly (security best practice)
- Use different credentials for dev/staging/production

## References
- [MongoDB Atlas Security Best Practices](https://docs.atlas.mongodb.com/security/security-best-practices/)
- [GitHub Secret Scanning](https://docs.github.com/en/code-security/secret-scanning)
- [OWASP: Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
