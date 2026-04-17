import PropTypes from "prop-types";
import css from "./Statistics.module.css";

const getRandomColor = () => {
  return `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`;
};

export const Statistics = ({ title, stats }) => {
  return (
    <section className={css.statistics}>
      {title && <h2>{title}</h2>}

      <ul className={css.statList}>
        {stats.map(({ id, label, percentage }) => (
          <li
            className={css.item}
            key={id}
            style={{ backgroundColor: getRandomColor() }}
          >
            <span>{label}</span>
            <span>{percentage}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
};