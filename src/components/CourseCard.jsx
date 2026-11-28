function CourseCard(props) {
  return (
    <div className="course-card">
      <img src={props.image} alt={props.title} />

      <div className="course-info">
        <h3>{props.title}</h3>
        <p>instructor: {props.email}</p>
      </div>
    </div>
  );
}

export default CourseCard;