from PIL import Image, ImageDraw
import sys

def remove_background(input_path, output_path):
    try:
        img = Image.open(input_path)
        img = img.convert("RGBA")
        
        # Get dimensions
        width, height = img.size
        
        # Corners to check
        corners = [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]
        
        # Tolerance for flood fill (thresh)
        tolerance = 50
        
        # We will use a temporary image to do the floodfill logic manually if needed, 
        # but ImageDraw.floodfill is best if it supports transparency.
        # However, floodfill fills with a color. We want to fill with transparent.
        
        # Strategy:
        # 1. Flood fill the background with a specific "key" color that is unlikely to be in the button (e.g., magenta (255, 0, 255, 0)).
        # 2. Then convert that key color to transparent.
        
        # But wait, we can just fill with (0,0,0,0) directly?
        # Let's try filling with (0,0,0,0).
        
        ImageDraw.floodfill(img, (0, 0), (0, 0, 0, 0), thresh=tolerance)
        ImageDraw.floodfill(img, (width-1, 0), (0, 0, 0, 0), thresh=tolerance)
        ImageDraw.floodfill(img, (0, height-1), (0, 0, 0, 0), thresh=tolerance)
        ImageDraw.floodfill(img, (width-1, height-1), (0, 0, 0, 0), thresh=tolerance)
        
        # Crop to content to remove excess transparent space
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
            
        img.save(output_path, "PNG")
        print(f"Successfully converted {input_path}")
    except Exception as e:
        print(f"Error converting {input_path}: {e}")

if __name__ == "__main__":
    remove_background("assets/images/btn_line_green.png", "assets/images/btn_line_green.png")
    remove_background("assets/images/btn_story_white.png", "assets/images/btn_story_white.png")
