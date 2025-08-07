import "./App.css";
// import response from "./assets/tickets.json";
import response1 from "./stores/tickets1.json";

interface Ticket {
  origin?: string;
  origin_name?: string;
  destination?: string;
  destination_name?: string;
  departure_date?: string;
  departure_time?: string;
  arrival_date?: string;
  arrival_time?: string;
  carrier?: string;
  stops?: number;
  price?: number;
}

function App() {
  // const tickets = data;
  //   [
  //   {
  //       //   },
  //   {
  //     origin: "VVO",
  //     origin_name: "Владивосток",
  //     destination: "TLV",
  //     destination_name: "Тель-Авив",
  //     departure_date: "12.05.18",
  //     departure_time: "17:20",
  //     arrival_date: "12.05.18",
  //     arrival_time: "23:50",
  //     carrier: "S7",
  //     stops: 1,
  //     price: 13100,
  //   },
  // ];
  const handleSubmit = (event) => {
    event.preventDefault();
    debugger;
  };

  return (
    <>
      <div>
        <div className="airplane">
          <img src="../public/globe.png" alt="Some image" />
        </div>

        <div className="container">
          <div className="filter">
            <h6>Валюта</h6>
            <div className="btn-group">
              <button>RUB</button>
              <button>USD</button>
              <button>EUR</button>
            </div>
            <h6>Количество пересадок</h6>
            <form onSubmit={handleSubmit} className="checkbox-group">
              <div className="chb-item">
                <label>
                  <input type="checkbox" name="all" />
                  Все
                </label>
              </div>
              <div className="chb-item">
                <label>
                  <input type="checkbox" name="non_stop" />
                  Без пересадок
                </label>
              </div>
              <div className="chb-item">
                <label>
                  <input type="checkbox" name="one_stop" />1 пересадка
                </label>
              </div>
              <div className="chb-iteiim">
                <label>
                  <input type="checkbox" name="two_stop" />2 пересадки
                </label>
              </div>
              <div className="chb-item">
                <label>
                  <input type="checkbox" name="three_stop" />3 пересадки
                </label>
              </div>
            </form>
          </div>
          <section className="ticketsList">
            {console.log(response1)}
            {/* {data.tickets.map((ticket: Ticket) => ( */}
            {/*   <div className="ticket" key="ticket.id"> */}
            {/*     <div className="section_pay"> */}
            {/*       <div className="logo_aircompany"> */}
            {/*         <img src="" alt="Логотип авиалинии" /> */}
            {/*       </div> */}
            {/**/}
            {/*       <button className="ticket_pay"> */}
            {/*         Купить за {ticket.price} руб */}
            {/*       </button> */}
            {/*     </div> */}
            {/*     <div className="data_ticket"> */}
            {/*       <div className="section_data_ticket"> */}
            {/*         <div className="time">{ticket.departure_time}</div> */}
            {/*         <div className="name"> */}
            {/*           {ticket.origin}, {ticket.origin_name} */}
            {/*         </div> */}
            {/*         <div className="date">{ticket.departure_date}</div> */}
            {/*       </div> */}
            {/*       <div className="stops"> */}
            {/*         <div>{ticket.stops} пересадка</div> */}
            {/*         <div>----------+</div> */}
            {/*       </div> */}
            {/*       <div className="section_data_ticket"> */}
            {/*         <div className="time">{ticket.arrival_time}</div> */}
            {/*         <div className="name"> */}
            {/*           {ticket.destination}, {ticket.destination_name} */}
            {/*         </div> */}
            {/*         <div className="date">{ticket.arrival_date}</div> */}
            {/*       </div> */}
            {/*     </div> */}
            {/*   </div> */}
            {/* ))} */}
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
