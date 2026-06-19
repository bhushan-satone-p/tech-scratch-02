const HeadingButton = ({ text }) => {
  return (
    <>
      <span className="text-(--secondary-color) capitalize py-2.5 px-3 rounded-sm border border-(--secondary-color)/20 w-fit text-start">
        {text}
      </span>
    </>
  );
};

export default HeadingButton;
