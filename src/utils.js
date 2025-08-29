export const getCurrentTime = () => {
    const now = new Date();
    return now.toTimeString().slice(0, 5); // "HH:MM"
  }

 export const timeDiff = (start, end) => {
      if (!start || !end) return null;
  
      // Convert "HH:mm" → minutes
      const [sh, sm] = start.split(":").map(Number);
      const [eh, em] = end.split(":").map(Number);
    
      const startMinutes = sh * 60 + sm;
      const endMinutes = eh * 60 + em;
    
      let diff = endMinutes - startMinutes;
      if (diff < 0) diff += 24 * 60; // handle crossing midnight
    
      const hours = Math.floor(diff / 60);
      const minutes = diff % 60;
    
      return { hours, minutes };
    } 