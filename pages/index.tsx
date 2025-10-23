
import { useState } from 'react';
import { removeBackground } from '@imgly/background-removal';
import styles from '@/styles/Home.module.css';

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setProcessedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (image) {
      setIsLoading(true);
      setError(null);
      try {
        const result = await removeBackground(image);
        setProcessedImage(URL.createObjectURL(result));
      } catch (e: any) {
        setError(e.message);
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleDownload = () => {
    if (processedImage) {
      const a = document.createElement('a');
      a.href = processedImage;
      a.download = 'processed-image.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>
          Remove Image Background
        </h1>

        <div className={styles.inputContainer}>
          <input type="file" onChange={onFileChange} accept="image/*" />
          <button onClick={processImage} disabled={!image || isLoading}>
            {isLoading ? 'Processing...' : 'Remove Background'}
          </button>
        </div>

        {error && <p className={styles.error}>Error: {error}</p>}

        <div className={styles.imagesContainer}>
          {image && (
            <div className={styles.imageWrapper}>
              <h2>Original Image</h2>
              <img src={image} alt="Original" />
            </div>
          )}
          {processedImage && (
            <div className={styles.imageWrapper}>
              <h2>Processed Image</h2>
              <img src={processedImage} alt="Processed" />
              <button onClick={handleDownload} className={styles.downloadButton}>
                Download
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
