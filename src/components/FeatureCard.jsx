const FeatureCard = ({ feature }) => {
  const { icon, title, description } = feature;
  return (
    <div className="rounded-xl bg-[#1c1c1c] relative group">
      <div className="absolute right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 mb-10">
        <img
          src="./images/svg/iiip-featurecard-bg.svg"
          alt="iiip-featurecard-bg"
          className="rounded-xl"
        />
      </div>
      <div className="p-10">
        <img src={`./images/svg/${icon}.svg`} alt={icon} />
        <h4 className="text-lg sm:text-xl font-semibold mb-3 mt-14 sm:mt-18">{title}</h4>
        <p className="text-white text-base font-light">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
