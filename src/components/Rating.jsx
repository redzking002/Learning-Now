import { useState, useEffect } from "react";

const Rating = ({defaultRating = 1, isEditable, onRatingChange = () => {}}) => {
  const [selecetedRating, setSelecetedRating] = useState(defaultRating);

  useEffect(() => {
    setSelecetedRating(defaultRating);
  }, [defaultRating]);

  useEffect(()=>{
    onRatingChange(selecetedRating)
  },[selecetedRating])
  
  return (
    <>
      <div className="rating">
        {[1, 2, 3, 4, 5].map((value) => (
          <input
            key={value}
            type="radio"
            name="rating-2"
            className={`mask mask-star-2  ${
              value <= selecetedRating ? "bg-orange-400" : "bg-orange-400/20"
            }`}
            aria-label={`${value} start`}
            onChange={isEditable ? () => setSelecetedRating(value) : undefined}
          />
        ))}
      </div>
    </>
  );
};

export default Rating;
