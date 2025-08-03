# 🚀 Deploy Your Startup Stack Customizations

**Burger ID:** 7  
**Server IP:** 3.81.31.238  
**SSH Key:** `serverburger-1-7.pem`

## 📋 Quick Start

Your deployment script is **pre-configured** for your specific server!

```bash
./deploy.sh
```

That's it! Your customizations will be live at your server URLs.

## 🎯 What This Does

1. **✅ Tests your SSH connection** to the server
2. **🔨 Builds your containers locally** (validates everything works)
3. **📤 Syncs your customized files** to the production server
4. **🚢 Rebuilds and restarts** containers on the server
5. **🏥 Runs health checks** to confirm deployment success

## ⚡ Deployment Options

### Full Deployment (Recommended)
```bash
./deploy.sh
```
- Builds locally first (catches errors early)
- Syncs all customizations
- Rebuilds on server
- Most reliable option

### Fast Deployment
```bash
./deploy.sh --fast
```
- Skips local build
- Syncs files and rebuilds on server
- Good for small changes

### Test Build Only
```bash
./deploy.sh --build-only
```
- Tests your changes locally
- No deployment to server
- Good for validation

## 🔧 Prerequisites

### 1. Download Your SSH Key
1. Go to your [Server Burger Dashboard](https://serverburger.app/dashboard/orders)
2. Download your SSH key for Burger #7
3. **Important:** Save as `serverburger-1-7.pem` in `~/.ssh/`

### 2. Test Connection
```bash
./scripts/ssh-connect.sh
```

## 🎯 What Makes This Work

✅ **Pre-configured Server IP:** 3.81.31.238  
✅ **Correct SSH Key Name:** serverburger-1-7.pem  
✅ **Startup Stack Stack Configuration:**
   - **Frontend:** Next.js 14 (Port 3000)
   - **Backend:** FastAPI (Port 8000)
   - **Database:** PostgreSQL 15 (Port 5432)

## 🌐 Your Live URLs

After deployment, your Startup Stack will be available at:
- **Frontend:** http://3.81.31.238:3000
- **Backend:** http://3.81.31.238:8000

## 📁 What Gets Deployed

**✅ Included:**
- All your customized source code
- Modified React/Vue/Svelte components  
- Updated styling and assets
- Configuration changes
- New features you've added

**❌ Excluded:**
- `.git/` directory
- `node_modules/` (rebuilt on server)
- Log files and temporary files
- Local environment files

## 🆘 Troubleshooting

### SSH Key Issues
```bash
# Wrong permissions? Fix with:
chmod 600 ~/.ssh/serverburger-1-7.pem

# Missing key? Download from:
# https://serverburger.app/dashboard/orders
```

### Build Failures
```bash
# Test locally first:
docker-compose build

# Check logs:
docker-compose logs
```

### Connection Issues
```bash
# Test server connection:
./scripts/ssh-connect.sh
```

## 💡 Pro Tips

1. **Always test locally first** - Run `docker-compose up -d` to verify your changes work
2. **Small changes?** Use `--fast` flag for quicker deployments  
3. **Major changes?** Use full deployment for safety
4. **Check health** - Script automatically verifies deployment success

## 🤖 Ask Your AI Assistant

Your AI assistant knows this deployment process! Just say:

> "Help me deploy my customizations to the live server"

They'll guide you through any issues and help optimize your deployment workflow.

---

**🎯 Remember:** Your development environment is now your deployment source. Any changes you make locally can be deployed to production with a single command!

**No manual configuration needed - everything is personalized for your Startup Stack deployment!** 🎉 