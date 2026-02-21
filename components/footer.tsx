export default function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-border px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg flex items-center justify-center text-sm">
                🍓
              </div>
              <span className="font-semibold text-foreground">SheLaunch <span className="text-primary">AI</span></span>
            </div>
            <p className="text-muted-foreground text-sm">
              AI-Powered Startup Platform for Women Entrepreneurs
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">Assessment</a></li>
              <li><a href="#" className="hover:text-foreground transition">Funding</a></li>
              <li><a href="#" className="hover:text-foreground transition">Schemes</a></li>
              <li><a href="#" className="hover:text-foreground transition">Incubators</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">Documentation</a></li>
              <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
              <li><a href="#" className="hover:text-foreground transition">Case Studies</a></li>
              <li><a href="#" className="hover:text-foreground transition">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">Privacy</a></li>
              <li><a href="#" className="hover:text-foreground transition">Terms</a></li>
              <li><a href="#" className="hover:text-foreground transition">Contact</a></li>
              <li><a href="#" className="hover:text-foreground transition">Get in touch</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>Powered by Gemini AI · Built for Women Founders</p>
          <p className="mt-2">© 2025 SheLaunch AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
