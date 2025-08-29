type Props = {
  image: string;
  selected: boolean;
  onClick: () => void;
};

const Card = ({ image, selected, onClick }: Props) => {
  return (
    <div className="card">
      <div className={selected ? "selected" : ""}>
        <img src={image} className="card-face" />

        <img
          className="card-back"
          src="/assets/fireship.png"
          onClick={onClick}
        />
      </div>
    </div>
  );
};

export default Card;
