'use client'
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Zap, Navigation, Users, Shield, BarChart3 } from "lucide-react";

export default function Home() {
  return (
   <>
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">RapidAid</h1>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="px-4 py-2 text-foreground hover:text-primary transition-colors">
              Login
            </Link>
            <Link href="/auth/register" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary rounded-full mb-6">
          <AlertCircle size={16} className="text-primary" />
          <span className="text-sm font-semibold text-primary">Emergency Response System</span>
        </div>

        <h2 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Emergency Help at{' '}
          <span className="text-primary">Lightning Speed</span>
        </h2>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          RapidAid connects patients, drivers, hospitals, and police in real-time to provide faster emergency response times and save lives.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/auth/register" className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Get Started Now
          </Link>
          <Link href="#features" className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors">
            Learn More
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="p-4 bg-card border border-border rounded-lg">
            <p className="text-2xl font-bold text-primary">0s</p>
            <p className="text-sm text-muted-foreground mt-1">Average Response</p>
          </div>
          <div className="p-4 bg-card border border-border rounded-lg">
            <p className="text-2xl font-bold text-primary">24/7</p>
            <p className="text-sm text-muted-foreground mt-1">Always Available</p>
          </div>
          <div className="p-4 bg-card border border-border rounded-lg">
            <p className="text-2xl font-bold text-primary">500+</p>
            <p className="text-sm text-muted-foreground mt-1">Active Partners</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-card py-20 border-y border-border">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-16">Why Choose RapidAid?</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-background border border-border rounded-lg p-8 hover:border-primary transition-colors">
              <Zap size={32} className="text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-3">Real-Time Coordination</h4>
              <p className="text-muted-foreground">Instant communication between all emergency stakeholders for faster response times.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-background border border-border rounded-lg p-8 hover:border-primary transition-colors">
              <Navigation size={32} className="text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-3">Live Tracking</h4>
              <p className="text-muted-foreground">GPS tracking of ambulances and police units for optimal route management.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-background border border-border rounded-lg p-8 hover:border-primary transition-colors">
              <Users size={32} className="text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-3">Crowd Coordination</h4>
              <p className="text-muted-foreground">Green corridor system with traffic control for seamless emergency passage.</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-background border border-border rounded-lg p-8 hover:border-primary transition-colors">
              <Shield size={32} className="text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-3">Secure Data</h4>
              <p className="text-muted-foreground">HIPAA-compliant encrypted storage for all patient medical information.</p>
            </div>

            {/* Feature 5 */}
            <div className="bg-background border border-border rounded-lg p-8 hover:border-primary transition-colors">
              <BarChart3 size={32} className="text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-3">Analytics</h4>
              <p className="text-muted-foreground">Comprehensive dashboards for system performance and response metrics.</p>
            </div>

            {/* Feature 6 */}
            <div className="bg-background border border-border rounded-lg p-8 hover:border-primary transition-colors">
              <AlertCircle size={32} className="text-primary mb-4" />
              <h4 className="text-xl font-semibold mb-3">24/7 Support</h4>
              <p className="text-muted-foreground">Round-the-clock monitoring and support for uninterrupted emergency service.</p>
            </div>
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-center mb-16">For Every Emergency Stakeholder</h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-card border border-border rounded-lg p-8">
            <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <AlertCircle size={24} className="text-primary" />
              Patients
            </h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>✓ Emergency SOS button with one tap</li>
              <li>✓ Real-time ambulance tracking</li>
              <li>✓ Medical history at fingertips</li>
              <li>✓ Direct communication with driver</li>
            </ul>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <Users size={24} className="text-primary" />
              Emergency Drivers
            </h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>✓ Real-time emergency alerts</li>
              <li>✓ Optimized route navigation</li>
              <li>✓ Patient information at arrival</li>
              <li>✓ Hospital bed availability status</li>
            </ul>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <Shield size={24} className="text-primary" />
              Hospitals
            </h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>✓ Incoming patient notifications</li>
              <li>✓ Bed capacity management</li>
              <li>✓ Department resource allocation</li>
              <li>✓ Patient medical records pre-arrival</li>
            </ul>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <Navigation size={24} className="text-primary" />
              Police &amp; Traffic Control
            </h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>✓ Real-time emergency location</li>
              <li>✓ Green corridor activation</li>
              <li>✓ Traffic control coordination</li>
              <li>✓ Incident management dashboard</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-card border-y border-border py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">Ready to Save Lives?</h3>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of users and institutions using RapidAid to respond faster and save more lives.
          </p>
          <Link href="/auth/register" className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Start Your Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">RapidAid</h4>
              <p className="text-sm text-muted-foreground">Emergency response at lightning speed</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Security</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">HIPAA</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 RapidAid. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
   </>
  );
}
