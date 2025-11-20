import { useState, useCallback, useRef, useEffect } from "react";
import Cropper from "react-easy-crop";
import { Upload, X, RotateCw, ZoomIn, ZoomOut, Check, Sliders, Image as ImageIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Slider } from "./ui/slider";

interface ImageUploadProps {
  value: string;
  onChange: (imageUrl: string) => void;
  aspectRatio?: number;
  label?: string;
}

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Area {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function ImageUpload({ value, onChange, aspectRatio = 16 / 9, label = "Image" }: ImageUploadProps) {
  const [imageSrc, setImageSrc] = useState<string>("");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<CropArea | null>(null);
  const [open, setOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onCropComplete = useCallback(
    (croppedArea: Area, croppedAreaPixels: CropArea) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    []
  );

  const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.addEventListener("load", () => resolve(image));
      image.addEventListener("error", (error) => reject(error));
      image.src = url;
    });

  const getRadianAngle = (degreeValue: number) => {
    return (degreeValue * Math.PI) / 180;
  };

  const getCroppedImg = async (
    imageSrc: string,
    pixelCrop: CropArea,
    rotation = 0,
    brightness = 100,
    contrast = 100,
    saturation = 100
  ): Promise<string> => {
    const image = await createImage(imageSrc);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("No 2d context");
    }

    const maxSize = Math.max(image.width, image.height);
    const safeArea = 2 * ((maxSize / 2) * Math.sqrt(2));

    // Rotate canvas if needed
    canvas.width = safeArea;
    canvas.height = safeArea;

    ctx.translate(safeArea / 2, safeArea / 2);
    ctx.rotate(getRadianAngle(rotation));
    ctx.translate(-safeArea / 2, -safeArea / 2);

    // Draw rotated image
    ctx.drawImage(
      image,
      safeArea / 2 - image.width * 0.5,
      safeArea / 2 - image.height * 0.5
    );

    // Get image data
    const data = ctx.getImageData(0, 0, safeArea, safeArea);
    
    // Create new canvas for cropped image
    canvas.width = pixelCrop.width;
    canvas.height = pixelCrop.height;

    // Put cropped data
    ctx.putImageData(
      data,
      Math.round(0 - safeArea / 2 + image.width * 0.5 - pixelCrop.x),
      Math.round(0 - safeArea / 2 + image.height * 0.5 - pixelCrop.y)
    );

    // Apply filters
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const dataArray = imageData.data;

    for (let i = 0; i < dataArray.length; i += 4) {
      let r = dataArray[i];
      let g = dataArray[i + 1];
      let b = dataArray[i + 2];

      // Brightness
      r = r * (brightness / 100);
      g = g * (brightness / 100);
      b = b * (brightness / 100);

      // Contrast
      const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
      r = factor * (r - 128) + 128;
      g = factor * (g - 128) + 128;
      b = factor * (b - 128) + 128;

      // Saturation
      const gray = r * 0.299 + g * 0.587 + b * 0.114;
      r = gray + (r - gray) * (saturation / 100);
      g = gray + (g - gray) * (saturation / 100);
      b = gray + (b - gray) * (saturation / 100);

      // Clamp values
      dataArray[i] = Math.min(255, Math.max(0, r));
      dataArray[i + 1] = Math.min(255, Math.max(0, g));
      dataArray[i + 2] = Math.min(255, Math.max(0, b));
    }

    ctx.putImageData(imageData, 0, 0);

    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve("");
            return;
          }
          // Convert blob to base64
          const reader = new FileReader();
          reader.onloadend = () => {
            resolve(reader.result as string);
          };
          reader.readAsDataURL(blob);
        },
        "image/jpeg",
        0.95
      );
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImageSrc(result);
        setOpen(true);
        setZoom(1);
        setRotation(0);
        setBrightness(100);
        setContrast(100);
        setSaturation(100);
        setCroppedAreaPixels(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!imageSrc || !croppedAreaPixels) {
      console.error("Missing image or crop area");
      return;
    }

    try {
      const croppedImage = await getCroppedImg(
        imageSrc,
        croppedAreaPixels,
        rotation,
        brightness,
        contrast,
        saturation
      );
      
      onChange(croppedImage);
      setOpen(false);
      setImageSrc("");
    } catch (error) {
      console.error("Error cropping image:", error);
      alert("Error processing image. Please try again.");
    }
  };

  const handleRemove = () => {
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setShowPreview(false);
  };

  const handleEdit = () => {
    if (value && value.startsWith("data:")) {
      setImageSrc(value);
      setOpen(true);
    }
  };

  return (
    <div className="space-y-3">
      <Label htmlFor={`image-${label}`} style={{ color: "#FFFFFF" }}>
        {label}
      </Label>

      {/* Current Image Preview */}
      {value && (
        <div
          className="relative w-full h-48 rounded-lg overflow-hidden border"
          style={{ borderColor: "#2A2A2A", backgroundColor: "#0E0E0E" }}
        >
          <img 
            src={value} 
            alt="Preview" 
            className="w-full h-full object-cover" 
            onLoad={() => setShowPreview(true)}
          />
          {showPreview && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-opacity">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleEdit}
                style={{ borderColor: "#2A2A2A", color: "#FFFFFF" }}
              >
                <ImageIcon className="h-4 w-4 mr-2" />
                Edit Image
              </Button>
            </div>
          )}
          <Button
            type="button"
            variant="destructive"
            size="sm"
            className="absolute top-2 right-2"
            onClick={handleRemove}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Upload Button */}
      {!value && (
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          style={{ borderColor: "#2A2A2A", color: "#FFFFFF" }}
          className="w-full"
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload Image
        </Button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        id={`image-${label}`}
      />

      {/* URL Input */}
      <div className="relative">
        <input
          type="url"
          placeholder="Or enter image URL directly"
          value={value && !value.startsWith("data:") ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 rounded border text-sm"
          style={{
            backgroundColor: "#0E0E0E",
            borderColor: "#2A2A2A",
            color: "#FFFFFF",
          }}
        />
      </div>

      {/* Crop & Adjust Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-5xl max-h-[95vh] overflow-y-auto p-6"
          style={{ backgroundColor: "#181818", borderColor: "#2A2A2A" }}
        >
          <DialogHeader>
            <DialogTitle style={{ color: "#FFFFFF", fontSize: "1.5rem", marginBottom: "0.5rem" }}>
              🎨 Crop & Adjust Image
            </DialogTitle>
            <DialogDescription style={{ color: "#9CA3AF", fontSize: "0.875rem" }}>
              Drag to crop • Use sliders to zoom, rotate, and adjust • Click "Apply Changes" to save
            </DialogDescription>
          </DialogHeader>

          {imageSrc && (
            <div className="space-y-6 mt-4">
              {/* Crop Area - Larger and more visible */}
              <div 
                className="relative w-full rounded-lg overflow-hidden"
                style={{ 
                  backgroundColor: "#000000",
                  minHeight: "500px",
                  height: "500px"
                }}
              >
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  rotation={rotation}
                  aspect={aspectRatio}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onRotationChange={setRotation}
                  onCropComplete={onCropComplete}
                  style={{
                    containerStyle: {
                      backgroundColor: "#000000",
                    },
                    mediaStyle: {
                      filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
                    },
                  }}
                />
              </div>

              {/* Controls Section - More visible */}
              <div className="space-y-5 pt-4 border-t" style={{ borderColor: "#2A2A2A" }}>
                <h3 className="text-lg font-semibold" style={{ color: "#FFFFFF" }}>
                  Adjustments
                </h3>

                {/* Zoom Control */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ZoomIn className="h-4 w-4" style={{ color: "#9CA3AF" }} />
                      <Label style={{ color: "#FFFFFF", fontWeight: 500 }}>Zoom</Label>
                    </div>
                    <span style={{ color: "#9CA3AF", fontSize: "0.875rem" }}>
                      {Math.round(zoom * 100)}%
                    </span>
                  </div>
                  <Slider
                    value={[zoom]}
                    onValueChange={(value) => setZoom(value[0])}
                    min={1}
                    max={3}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                {/* Rotation Control */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <RotateCw className="h-4 w-4" style={{ color: "#9CA3AF" }} />
                      <Label style={{ color: "#FFFFFF", fontWeight: 500 }}>Rotation</Label>
                    </div>
                    <span style={{ color: "#9CA3AF", fontSize: "0.875rem" }}>
                      {rotation}°
                    </span>
                  </div>
                  <Slider
                    value={[rotation]}
                    onValueChange={(value) => setRotation(value[0])}
                    min={0}
                    max={360}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Brightness Control */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sliders className="h-4 w-4" style={{ color: "#9CA3AF" }} />
                      <Label style={{ color: "#FFFFFF", fontWeight: 500 }}>Brightness</Label>
                    </div>
                    <span style={{ color: "#9CA3AF", fontSize: "0.875rem" }}>
                      {brightness}%
                    </span>
                  </div>
                  <Slider
                    value={[brightness]}
                    onValueChange={(value) => setBrightness(value[0])}
                    min={0}
                    max={200}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Contrast Control */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label style={{ color: "#FFFFFF", fontWeight: 500 }}>Contrast</Label>
                    <span style={{ color: "#9CA3AF", fontSize: "0.875rem" }}>
                      {contrast}%
                    </span>
                  </div>
                  <Slider
                    value={[contrast]}
                    onValueChange={(value) => setContrast(value[0])}
                    min={0}
                    max={200}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Saturation Control */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label style={{ color: "#FFFFFF", fontWeight: 500 }}>Saturation</Label>
                    <span style={{ color: "#9CA3AF", fontSize: "0.875rem" }}>
                      {saturation}%
                    </span>
                  </div>
                  <Slider
                    value={[saturation]}
                    onValueChange={(value) => setSaturation(value[0])}
                    min={0}
                    max={200}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t" style={{ borderColor: "#2A2A2A" }}>
                <Button
                  type="button"
                  onClick={handleSave}
                  disabled={!croppedAreaPixels}
                  className="bg-[#D40000] hover:bg-[#b00000] flex-1 h-11 text-base font-medium"
                >
                  <Check className="h-5 w-5 mr-2" />
                  Apply Changes
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setOpen(false);
                    setImageSrc("");
                  }}
                  style={{ borderColor: "#2A2A2A", color: "#FFFFFF" }}
                  className="h-11 px-6"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
