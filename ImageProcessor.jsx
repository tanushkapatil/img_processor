/**
 * ImageProcessor Component
 * A complete image processing tool that allows users to upload, resize, and manage images
 */
const ImageProcessor = () => {
  // State for the currently selected image file
  const [selectedImage, setSelectedImage] = React.useState(null);
  
  // State for image preview URL
  const [previewUrl, setPreviewUrl] = React.useState(null);
  
  // State for width and height input values
  const [width, setWidth] = React.useState(800);
  const [height, setHeight] = React.useState(600);
  
  // State for resolution selection (affects image quality)
  const [resolution, setResolution] = React.useState('Medium');
  
  // State to store all processed images in the gallery
  const [gallery, setGallery] = React.useState([]);

  /**
   * Handle image file selection
   * Creates a preview URL when user selects an image
   */
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      
      // Create a URL for image preview
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  /**
   * Get quality value based on selected resolution
   * Low: 0.5, Medium: 0.8, High: 1.0
   */
  const getQuality = () => {
    switch (resolution) {
      case 'Low':
        return 0.5;
      case 'Medium':
        return 0.8;
      case 'High':
        return 1.0;
      default:
        return 0.8;
    }
  };

  /**
   * Process the selected image
   * - Resizes image to specified width and height
   * - Applies quality based on resolution
   * - Adds processed image to gallery
   */
  const processImage = () => {
    if (!selectedImage || !previewUrl) {
      alert('Please select an image first!');
      return;
    }

    // Create an image element to load the selected image
    const img = new Image();
    
    img.onload = () => {
      // Create a canvas element for image processing
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Set canvas dimensions to the desired output size
      canvas.width = width;
      canvas.height = height;
      
      // Draw the image on canvas with new dimensions
      ctx.drawImage(img, 0, 0, width, height);
      
      // Get the quality value based on resolution
      const quality = getQuality();
      
      // Convert canvas to data URL with quality settings
      const processedImageUrl = canvas.toDataURL('image/jpeg', quality);
      
      // Create a gallery item with metadata
      const galleryItem = {
        id: Date.now(), // Unique ID using timestamp
        url: processedImageUrl,
        width: width,
        height: height,
        resolution: resolution,
        processedAt: new Date().toLocaleString()
      };
      
      // Add processed image to gallery
      setGallery(prevGallery => [...prevGallery, galleryItem]);
      
      // Show success message
      alert('Image processed successfully!');
    };
    
    // Load the preview URL into the image element
    img.src = previewUrl;
  };

  /**
   * Remove an image from the gallery
   */
  const removeFromGallery = (id) => {
    setGallery(prevGallery => prevGallery.filter(item => item.id !== id));
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Image Processor</h1>
      
      {/* Main Processor Section */}
      <div className="processor-container">
        <h2>Upload & Configure</h2>
        
        {/* Image Upload Input */}
        <div className="input-group">
          <label htmlFor="imageUpload">Select Image:</label>
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input"
          />
        </div>

        {/* Image Preview */}
        {previewUrl && (
          <div className="preview-section">
            <h3>Preview:</h3>
            <img 
              src={previewUrl} 
              alt="Preview" 
              className="preview-image"
            />
          </div>
        )}

        {/* Width Input */}
        <div className="input-group">
          <label htmlFor="width">Width (px):</label>
          <input
            id="width"
            type="number"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            min="1"
            className="number-input"
          />
        </div>

        {/* Height Input */}
        <div className="input-group">
          <label htmlFor="height">Height (px):</label>
          <input
            id="height"
            type="number"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            min="1"
            className="number-input"
          />
        </div>

        {/* Resolution Dropdown */}
        <div className="input-group">
          <label htmlFor="resolution">Resolution:</label>
          <select
            id="resolution"
            value={resolution}
            onChange={(e) => setResolution(e.target.value)}
            className="select-input"
          >
            <option value="Low">Low (50% quality)</option>
            <option value="Medium">Medium (80% quality)</option>
            <option value="High">High (100% quality)</option>
          </select>
        </div>

        {/* Process Button */}
        <button 
          onClick={processImage}
          className="process-button"
        >
          Process Image
        </button>
      </div>

      {/* Gallery Section */}
      <div className="gallery-container">
        <h2>Gallery ({gallery.length} images)</h2>
        
        {gallery.length === 0 ? (
          <p className="empty-message">No processed images yet. Upload and process an image to get started!</p>
        ) : (
          <div className="gallery-grid">
            {gallery.map((item) => (
              <div key={item.id} className="gallery-item">
                <img 
                  src={item.url} 
                  alt={`Processed ${item.processedAt}`}
                  className="gallery-image"
                />
                <div className="gallery-info">
                  <p><strong>Size:</strong> {item.width} x {item.height}px</p>
                  <p><strong>Quality:</strong> {item.resolution}</p>
                  <p><strong>Processed:</strong> {item.processedAt}</p>
                  <button 
                    onClick={() => removeFromGallery(item.id)}
                    className="remove-button"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Render the component to the DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ImageProcessor />);
