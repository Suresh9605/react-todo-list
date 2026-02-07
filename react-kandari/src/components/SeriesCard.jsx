import styles from "./Netflix.module.css";
import styled from  "styled-components";

export const SeriesCard = (props) => {
  console.log(props);
  const { img_url, name, rating, description, cast, genre, watch_url } =  props.data;

        
  // const btn_style = {}
    // const ButtonKandari = styled.button ({
    //       padding: "1.2rem 2.4rem",
    //       border: "none",
    //       fontSize: "1.6rem",
    //       backgroundColor: `${rating >= 8.0 ? "#7dcea0" : "#f7dc6f"}`,
    //       color: "var(--btn-color)",
    //       fontWeight: "bold",
    //       cursor: "pointer",
    //   });
         
    
     // const btn_style = {}
      const ButtonKandari = styled.button`
          padding: 1.2rem 2.4rem;
          border: none;
          font-size: 1.6rem;
          background-color: ${(props) => props.rating >= 8.0 ? "#7dcea0" : "#f7dc6f"};
          color: var(--btn-color);
          font-weight: bold;
          cursor: pointer;
      `;

      const Rating = styled.h3`
      font-size:  1.6rem;
      color: #7dcea0;
      text-trasform: capitalize;
     `;
        

        const ratingClass = rating >= 8.0 ? styles.super_hit : styles.average;

  return (
    <li className={styles.card}>
      <div>
        <img src={img_url} alt={name} width="400" height="300"/>
      </div>
      {/* <div className={styles["card-content"]}> */}
      <div className="flex flex-col gap-6 py-[3.2rem] px-[1.2rem]"> 
      <h2>Name: {name}</h2>
      <Rating>
        Rating: 
        <span className= {`${styles.rating} ${ratingClass}`}> {rating}</span>
      </Rating>
      <p className="text-3xl font-bold underline text-cyan-300">Summary: {description}</p>
      <p>Genre: {genre}</p>
      <p>Cast: {cast}</p>
      <a href={watch_url} target="_blank">
        {/* <button style={btn_style}>Watch Now</button> */}
        <ButtonKandari rating={rating}>Watch Now</ButtonKandari>
      </a>
      </div>
    </li>
  );
};