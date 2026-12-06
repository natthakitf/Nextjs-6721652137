const interests = ["ออกแบบเว็บไซต์", "เทคโนโลยี", "ถ่ายภาพ"];

export default function Home() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="site-title" href="#home">ประวัติส่วนตัว</a>
      </header>

      <main id="home" className="profile">
        <section className="photo-column" aria-label="รูปโปรไฟล์">
          <img
            className="profile-image"
            src="/profile.jpg"
            alt="รูปโปรไฟล์ตัวอย่าง เปลี่ยนเป็นรูปของคุณได้"
            width="420"
            height="520"
          />
          <p className="photo-caption">รูปภาพประจำตัว</p>
        </section>

        <div className="profile-details">
          <header className="intro">
            <p className="eyebrow">แนะนำตัว</p>
            <h1>นายณัฐกิตติ์ เฟื่องฟุ้ง</h1>
            <p className="student-id">รหัสนักศึกษา <span>6721652137</span></p>
          </header> 

          <section className="info-section" aria-labelledby="about-heading">
            <h2 id="about-heading">เกี่ยวกับฉัน</h2>
            <p>
              สวัสดีครับ ผมเป็นนักศึกษาที่สนใจการสร้างเว็บไซต์และเทคโนโลยี
              ชอบเรียนรู้สิ่งใหม่ ๆ และอยากพัฒนาความคิดให้กลายเป็นผลงานที่ใช้งานได้จริง
            </p>
          </section>

          <section className="info-section" aria-labelledby="interest-heading">
            <h2 id="interest-heading">ความสนใจ</h2>
            <ul className="interest-list">
              {interests.map((interest) => <li key={interest}>{interest}</li>)}
            </ul>
          </section>

          <section className="goal-section" aria-labelledby="goal-heading">
            <h2 id="goal-heading">เป้าหมายในอนาคต</h2>
            <p>อยากพัฒนาทักษะด้านการทำเว็บไซต์ และสร้างผลงานที่เป็นประโยชน์กับผู้อื่น</p>
          </section>
        </div>
      </main>

      <footer className="site-footer" aria-label="ส่วนท้าย" />
    </div>
  );
}
