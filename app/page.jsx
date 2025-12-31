import Image from 'next/image';

const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    color: '#333',
    lineHeight: 1.6,
  },

  hero: {
    position: 'relative',
    textAlign: 'center',
    padding: '150px 20px',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh',
  },
  heroBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -2,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: -1,
  },
  heroTitle: {
    fontSize: '56px',
    fontWeight: 'bold',
    margin: '0 0 20px 0',
    textShadow: '0 2px 10px rgba(0,0,0,0.3)',
  },
  heroSubtitle: {
    fontSize: '22px',
    margin: '0 0 40px 0',
    opacity: 0.9,
    maxWidth: '600px',
    textShadow: '0 2px 10px rgba(0,0,0,0.3)',
  },
  ctaButton: {
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    padding: '15px 35px',
    fontSize: '18px',
    fontWeight: 'bold',
    borderRadius: '8px',
    cursor: 'pointer',
    textDecoration: 'none',
  },
  section: {
    padding: '80px 40px',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: '40px',
    fontWeight: 'bold',
    marginBottom: '60px',
  },
  howItWorksContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '40px',
    maxWidth: '1200px',
    margin: '0 auto',
    alignItems: 'start',
  },
  step: {
    textAlign: 'left',
  },
  stepTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#0070f3',
  },
  billboardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  billboardCard: {
    border: '1px solid #eaeaea',
    borderRadius: '10px',
    overflow: 'hidden',
    backgroundColor: '#fff',
    boxShadow: '0 8px 16px rgba(0,0,0,0.05)',
    textAlign: 'left',
  },
  billboardCardContent: {
    padding: '20px',
  },
  billboardTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  billboardLocation: {
    color: '#555',
    marginBottom: '15px',
  },
  billboardPrice: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#0070f3',
  },
  footer: {
    backgroundColor: '#111',
    color: '#aaa',
    textAlign: 'center',
    padding: '50px 20px',
  }
};

export default function Home() {
  return (
    <div style={styles.container}>


      <main>
        {/* Hero Section */}
        <section style={styles.hero}>
          <div style={styles.heroBackground}>
            <Image
              src="/images/hero-background.avif"
              alt="A vibrant city scene with many billboards"
              fill
              style={{ objectFit: 'cover' }}
              quality={80}
              priority
            />
          </div>
          <div style={styles.heroOverlay}></div>
          <h1 style={styles.heroTitle}>Advertise in the Real World</h1>
          <p style={styles.heroSubtitle}>Your message, delivered to millions. The premier marketplace for high-impact outdoor advertising.</p>
          <a href="/marketplace" style={styles.ctaButton}>Find Your Billboard</a>
        </section>

        {/* How It Works Section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Get Your Ad Live in 3 Easy Steps</h2>
          <div style={styles.howItWorksContainer}>
            <div style={styles.step}>
              <Image src="/images/discover.avif" alt="A person pointing at a map" width={400} height={300} style={{borderRadius: '10px', marginBottom: '20px', width: '100%', height: 'auto'}} />
              <h3 style={styles.stepTitle}>1. Discover</h3>
              <p>Use our interactive map and powerful filters to find the perfect billboard location for your campaign.</p>
            </div>
            <div style={styles.step}>
               <Image src="/images/book.webp" alt="A calendar with dates being selected" width={400} height={300} style={{borderRadius: '10px', marginBottom: '20px', width: '100%', height: 'auto'}} />
              <h3 style={styles.stepTitle}>2. Book</h3>
              <p>Select your desired dates, upload your creative, and complete your booking with our secure checkout.</p>
            </div>
            <div style={styles.step}>
               <Image src="/images/launch.webp" alt="A rocket launching into the sky" width={400} height={300} style={{borderRadius: '10px', marginBottom: '20px', width: '100%', height: 'auto'}} />
              <h3 style={styles.stepTitle}>3. Launch</h3>
              <p>Watch your campaign go live. Track performance and reach your audience in the real world.</p>
            </div>
          </div>
        </section>

        {/* Featured Billboards Section */}
        <section style={{...styles.section, backgroundColor: '#fafafa'}}>
          <h2 style={styles.sectionTitle}>Featured Locations</h2>
          <div style={styles.billboardGrid}>
            <div style={styles.billboardCard}>
              <Image src="/images/discover.avif" alt="Billboard in a busy city center at night" width={500} height={400} style={{width: '100%', height: 'auto'}} />
              <div style={styles.billboardCardContent}>
                <h3 style={styles.billboardTitle}>Downtown Digital Display</h3>
                <p style={styles.billboardLocation}>Main Street, Islamabad City</p>
                <p style={styles.billboardPrice}>Rs.5,000 / day</p>
              </div>
            </div>
            <div style={styles.billboardCard}>
              <Image src="/images/billboard-3.avif" alt="Large billboards on a highway with traffic" width={500} height={400} style={{width: '100%', height: 'auto'}} />
              <div style={styles.billboardCardContent}>
                <h3 style={styles.billboardTitle}>Highway 101 Hotspot</h3>
                <p style={styles.billboardLocation}>Highway Punjab</p>
                <p style={styles.billboardPrice}>Rs.7,000 / day</p>
              </div>
            </div>
            <div style={styles.billboardCard}>
              <Image src="/images/billboard-2.avif" alt="Static billboard in a shopping district" width={500} height={400} style={{width: '100%', height: 'auto'}} />
               <div style={styles.billboardCardContent}>
                <h3 style={styles.billboardTitle}>Shopping District Static</h3>
                <p style={styles.billboardLocation}>Oak Avenue Shopping Center</p>
                <p style={styles.billboardPrice}>Rs.6,000 / day</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        <p>&copy; 2025 BillBoarder Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
