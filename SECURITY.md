# Security Policy

## Protecting Sensitive Information

### Environment Variables
- **Never commit `.env` files to GitHub** - They are already in `.gitignore`
- Always use `.env.example` as a template with placeholder values
- Keep real credentials in `.env` (local machine only)

### Secrets Management
1. **MongoDB Connection String**
   - Username: Use a read/write user, not the admin user
   - Password: Use a strong, randomly generated password
   - Location: Store in `.env` file only, never in code

2. **JWT Secret**
   - Generate a secure random string (at least 32 characters)
   - Use different keys for development and production
   - Example: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

3. **API Keys (Razorpay)**
   - Key ID: Can be public (used in frontend)
   - Key Secret: MUST be kept private (backend only)
   - Rotate keys if accidentally exposed

### If You Accidentally Expose Secrets
1. **Change Credentials Immediately**
   - Reset MongoDB password in Atlas dashboard
   - Regenerate API keys in Razorpay dashboard
   - Generate new JWT secret

2. **Clean Git History** (if committed to git)
   ```bash
   # Search for sensitive data
   git log --all --full-history -S "your_secret" -- .
   
   # Remove from history
   git filter-branch --tree-filter 'rm -f .env' --prune-empty -f HEAD
   
   # Force push (be careful!)
   git push origin --force --all
   ```

3. **Verify with git-secrets**
   ```bash
   npm install -g git-secrets
   git secrets --install
   git secrets --add 'mongodb+srv://'
   git secrets --add 'RAZORPAY_KEY_SECRET'
   ```

### Development Best Practices
- Use test/sandbox credentials for development
- Rotate keys regularly
- Never use production credentials locally
- Enable 2FA on MongoDB Atlas and Razorpay accounts
- Review git logs before pushing to public repos

### Vercel Deployment
Set environment variables in Vercel dashboard, not in `vercel.json`:
1. Go to Project Settings → Environment Variables
2. Add each variable from `.env.example`
3. Set them to production values (different from development)
4. Vercel will inject them at build/runtime

## Current Status
✅ `.env` is in `.gitignore` - protected from commits
✅ `.env.example` uses placeholder values - safe to share
✅ No real credentials in git history
✅ Ready for secure production deployment
