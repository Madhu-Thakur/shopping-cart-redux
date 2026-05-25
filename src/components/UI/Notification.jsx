function Notification(props) {
  return (
    <section className={props.status}>
      <h2>{props.title}</h2>

      <p>{props.message}</p>
    </section>
  );
}

export default Notification;