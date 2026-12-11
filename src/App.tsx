import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndEducation } from './components/AboutAndEducation';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { InternshipsAndActivities } from './components/InternshipsAndActivities';
import { CertificatesGallery } from './components/CertificatesGallery';
import { Contact } from './components/Contact';
import { INITIAL_CERTIFICATES } from './data/portfolioData';
import { CertificateItem } from './types/portfolio';
import { loadPersistedData, savePersistedData } from './utils/storage';

const PROFILE_STORAGE_KEY = 'gowri_profile_photo_v1';
const CERTS_STORAGE_KEY = 'gowri_certificates_v1';

export function App() {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [certificates, setCertificates] = useState<CertificateItem[]>(INITIAL_CERTIFICATES);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted portrait & uploaded certificate images on load
  useEffect(() => {
    (async () => {
      const savedPhoto = await loadPersistedData<string | null>(PROFILE_STORAGE_KEY);
      if (savedPhoto) setProfileImage(savedPhoto);

      const savedCerts = await loadPersistedData<CertificateItem[]>(CERTS_STORAGE_KEY);
      if (savedCerts && savedCerts.length > 0) {
        setCertificates(savedCerts);
      }
      setHydrated(true);
    })();
  }, []);

  const handleUpdateProfileImage = async (dataUrl: string | null) => {
    setProfileImage(dataUrl);
    await savePersistedData(PROFILE_STORAGE_KEY, dataUrl);
  };

  const handleUpdateCertificates = async (updated: CertificateItem[]) => {
    setCertificates(updated);
    await savePersistedData(CERTS_STORAGE_KEY, updated);
  };

  if (!hydrated) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero
          profileImage={profileImage}
          onUpdateProfileImage={handleUpdateProfileImage}
        />
        <AboutAndEducation />
        <Skills />
        <Projects />
        <InternshipsAndActivities />
        <CertificatesGallery
          certificates={certificates}
          onUpdateCertificates={handleUpdateCertificates}
        />
      </main>
      <Contact />
    </div>
  );
}

export default App;