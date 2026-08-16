import { RiCoinFill, RiFileMarkedFill, RiHotelLine } from "react-icons/ri";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";

export function StudentDashboard({ showSidebar, setShowSidebar }) {
  return (
    <div className="relative flex">
      <Sidebar showSidebar={showSidebar} />
      <div className="">
        <Header setShowSidebar={setShowSidebar} />
        <div className="relative top-30 left-15">
          <div>
            <h1>Dashboard</h1>
            <div>
              <span>Finance</span>
              <span>View Statement</span>
            </div>
          </div>

          {/* sections */}
          <div>
            <div>
              <section>
                <div>
                  <h2>Welcome back, Kimani</h2>
                  <p>
                    We're delighted to have you. Need help on system walk
                    through? Navigate to virtual assistant on the side menu
                  </p>
                </div>
                <img
                  src="http://portal.mksu.ac.ke/assets/images/sd.svg"
                  alt=""
                />
              </section>

              <section>
                <div>
                  <span>Current Registered Units</span>
                  <span>View All</span>
                </div>
                <section>
                  <div>
                    <span>Unit Name</span>
                    <span>Unit Code</span>
                    <span>Status</span>
                  </div>
                  <div>
                    <img
                      src="http://portal.mksu.ac.ke/assets/images/empty-box.png"
                      alt=""
                    />
                    <span>No Units</span>
                    <span>No registered units for current semester found</span>
                  </div>
                </section>
              </section>
            </div>

            <div>
              <section>
                <div>
                  <RiCoinFill />
                </div>
                <div>
                  <h3>Fee Balance</h3>
                  <span>KES 28,900.60</span>
                  <button>Pay Now</button>
                </div>
              </section>

              <section>
                <div>
                  <RiFileMarkedFill />
                </div>
                <div>
                  <h3>Semester May-Aug 2026</h3>
                  <p>Bachelor of Science (Computer Science)</p>
                  <h3>Current Session Progress</h3>
                  <div>
                    <span>92%</span>
                    <div />
                  </div>
                </div>
              </section>

              <section>
                <div>Hostel Info</div>
                <div>
                  <RiHotelLine />
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
