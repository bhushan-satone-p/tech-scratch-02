import TimeLineRowServiceCards from "../components/TimeLineRowServiceCards";

const TimeLineRow = (data) => {
  console.log("data :-", data);

  return (
    <div className="relative z-20 space-y-6 lg:space-y-24 xl:space-y-44 overflow-hidden px-4">
      {data?.data?.map((service, idx) => {
        return (
          <TimeLineRowServiceCards
            key={idx}
            service={service}
            idx={idx}
          />
        );
      })}
    </div>
  );
};

export default TimeLineRow;
