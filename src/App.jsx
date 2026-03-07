import React, { useRef, useEffect, useState } from "react";
import "./App.css";

function Section({ id, title, subtitle, sectionRef, children }) {
  return (
    <section id={id} ref={sectionRef} className="section">
      <h2 className="sectionTitle">{title}</h2>
      {subtitle && <h3 className="sectionSubtitle">{subtitle}</h3>}
      <div className="content">{children}</div>
    </section>
  );
}

function App() {
  const [active, setActive] = useState("intro");

  const sectionRefs = {
    intro: useRef(null),
    week1: useRef(null),
    week2: useRef(null),
    week3: useRef(null),
    week4: useRef(null),
    week5: useRef(null),
    week6: useRef(null),
    references: useRef(null),
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (key) => {
    sectionRefs[key].current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pageWrapper">
      <div className="background">
         <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
      </div>
        <div className="layoutGrid">

          <nav className="sideNav">
            {Object.keys(sectionRefs).map((key) => (
              <button
                key={key}
                onClick={() => scrollTo(key)}
                className={active === key ? "active" : ""}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </nav>

          <main className="mainContent">

            <Section
              id="intro"
              title="ISTA 161 Portfolio"
              subtitle="Introduction"
              sectionRef={sectionRefs.intro}
            >
              <div className="introBox">
                <p>Hello, my name is Danila Oleinikov. I am from Petropavlovsk, Kazakhstan. I am majoring in Information Systems in Management.</p>
                <p>This website presents my written work from ISTA 161. The course explored data, ethics, digital technologies, research standards, regulation, and preservation. Each week addressed a different aspect of responsible data practice in the digital age.</p>
              </div>
            </Section>

            <Section id="week1" title="Week 1" subtitle="Digitization, Ethics, and Regulation" sectionRef={sectionRefs.week1}>
              <h4>1. Personal Introduction</h4>
              <p> Hello, my name is Danila Oleinikov. I am from Petropavlovsk, Kazakhstan. I am majoring in Information Systems in Management. My favorite possession is probably the DIY arcade stick I made with my dad. You can see it in the photo alongside my cat, Kokos. An old chessboard was used as the body of the stick. I am not very good at working with a rotary hammer, so my dad did all the drilling for the buttons and also helped with wrapping it in vinyl. Everything else was done by me. Playing fighting games with an arcade stick is more fun and exciting for me compared to using a gamepad. Wavedashing as the Mishimas in Tekken using a stick gives me a level of satisfaction that I cannot get otherwise.</p>
              <img src="./src/assets/Screenshot 2026-01-21 203349.png" alt="" />
              <h4>2. Digitization vs Digitalization</h4>
              <p> Brennen & Kreiss explain that digitization means converting something non-digital into a digital format, while digitalization refers to how digital technologies transform activities and habits. An example from my life is buying old games that originally existed on discs and now playing as digital files (digitization). Digitalization is how online platforms like Steam changed how I access, store, and play games instead of using physical media.</p>
              <h4>3. Ethical Concerns of Technology</h4>
              <p>Schoentgen & Wilkinson discuss several ethical concerns of technology, including privacy risks, the spread of misinformation, and unequal power between users and technology companies. In my opinion, misinformation is the most important issue because false information spreads quickly and can negatively influence society and public opinion.</p>
              <h4>4. Regulation of Technology</h4>
              <p>Schoentgen & Wilkinson note that regulating technology is difficult because technological development is very fast, laws are slow, and regulations differ between countries. Based on my experience, regulation should focus on general rules such as privacy protection and accountability, while remaining flexible enough to adapt to new technologies.</p>
              <h4>5. Social Networks and Responsibility</h4>
              <p>Social networks raise ethical questions such as who should be allowed to post content, how harmful or misleading information should be controlled, and whether platforms should prioritize engagement over users well-being. This technology is significant because it strongly affects people’s emotions and opinions. Although social networks are not entirely bad, unrestricted posting contributes to negativity, which is why stronger responsibility for posting content is important.</p>
            </Section>

            <Section id="week2" title="Week 2" subtitle="Data and the Data Life Cycle" sectionRef={sectionRefs.week2}>
              <h4>1. Definition of Data</h4>
              <p>Gutman & Goldmeier (2021) define data as encoded information, meaning knowledge that is given a form so it can be shared with others. I worked on a data project in the ISTA 131 course, where I used the Python libraries pandas and matplotlib to extract and present insights from a dataset. I chose a dataset showing the number of players in different computer games on the Steam platform. It was interesting to observe changes in trends over time, as some games peaked at release and quickly declined, while others continued to grow and become more popular. Working with this kind of data was a new and valuable experience for me. </p>
              <img src="./src/assets/Screenshot 2026-01-22 1424071.png" alt="" />
              <h4>2. Data Science</h4>
              <p>According to Berman et al., data science is an interdisciplinary field that focuses on extracting knowledge and insight from data and turning it into action by combining statistics, data analysis, computing, and data management. I think it is essential in the digital age because almost every field now relies on data to make decisions, improve systems, and create new knowledge.</p>
              <h4>3. The Data Life Cycle</h4>
              <p>The data life cycle describes how data moves from creation to long-term storage or deletion. The five steps are acquiring data, cleaning and organizing it, using and reusing it for analysis, publishing and sharing it, and finally preserving or destroying it. I do not think it is missing anything, but I think ethics should be more explicitly emphasized at every stage, not just as a surrounding context.</p>
              <h4>4. Ethical Issues in Data Management</h4>
              <p>Managing data across its life cycle is an ethical issue because data can affect people’s privacy, security, and opportunities. Poor handling of data can lead to misuse, bias, or harm, so responsible stewardship is necessary to ensure data is used fairly and transparently.</p>
              <h4>5. Quantitative vs Qualitative Data</h4>
              <p>Quantitative data is numerical and measurable, while qualitative data focuses on descriptions, opinions, and context. In my Steam players project, most of the data was quantitative, such as player counts over time, but qualitative aspects were still present when interpreting why trends changed, for example due to game updates, reviews, or community interest. Even though qualitative data is not always numerical, it still follows the data life cycle because it must be collected, interpreted, and handled responsibly.</p>
              <h4>6. Data Sources</h4>
              <p>One place to find pools of data for data science projects is Kaggle, where users share datasets on topics such as health, finance, games, and social behavior for public analysis and learning. I personally used Kaggle while completing the final project for ISTA 131. </p>
              
            </Section>

            <Section id="week3" title="Week 3" subtitle="Data Cleaning and Quality" sectionRef={sectionRefs.week3}>
              <h4>1. What is Data Cleaning?</h4>
              <p>Data cleaning means checking data carefully to find mistakes, missing values, or inconsistencies and then fixing them. This process helps make sure the data can be trusted and used correctly. Van den Broeck et al. explain that without data cleaning, errors can stay hidden in a dataset and later affect analysis results. Even small mistakes, such as wrong values or duplicated entries, can lead to incorrect conclusions. Data cleaning improves accuracy and helps researchers feel more confident about their findings.</p>
              <h4>2. Steps in Data Cleaning</h4>
              <p>According to Van den Broeck et al., data cleaning usually happens in three main steps. The first step is screening, where the researcher looks through the data to find missing values, outliers, or strange patterns. The second step is diagnosis, where the researcher decides whether these issues are real errors or valid values. The final step is treatment, where errors are corrected, replaced, or removed in a careful and documented way. These steps help ensure that changes to the data are reasonable and transparent.</p>
              <h4>3. Why Errors Occur</h4>
              <p>Errors happen because both people and systems can make mistakes when collecting, recording, or processing data. For example, data can be entered incorrectly, measurement tools can fail, or information can be lost. In medical research, clean data is especially important because decisions based on poor data can lead to wrong diagnoses or harmful treatments. Clean data reduces risk and supports safer, more reliable decisions.</p>
              <h4>4. Cleaning All Types of Data</h4>
              <p>All types of data need cleaning, not only large datasets. Small datasets and qualitative data can also contain missing or incorrect information. Cleaning data helps make results more accurate, fair, and reliable, regardless of the dataset size.</p>
              <h4>5. Data Quality and Ethics</h4>
              <p>Koltay explains that clean data is important in the digital age because data quality affects trust and ethics. When data is inaccurate or incomplete, it can lead to unfair or harmful decisions, especially in big data systems and algorithms. Data quality attributes like accuracy, completeness, timeliness, and interpretability help ensure data is fit for use. Ethically, clean data supports transparency, accountability, and responsible decision-making in digital systems.</p>
            
            </Section>

            <Section id="week4" title="Week 4" subtitle="Legal, Ethical, and Research Standards" sectionRef={sectionRefs.week4}>
              <h4>1. GDPR and CCPA</h4>
              <p>Drawing from Alby's chapter: the GDPR (General Data Protection Regulation) is a law regulating the sharing and use of personal data of internet users, consumers, and people in general. It was established in European Union in 2016 and is currently adopted by each EU member state. GDPR is crucially important because it ensures that companies handle data properly and avoid harming individuals by complying with established rules. Transparency is especially important to me because I want to know for which purposes my data is used and whether my data is collected in the first place. I think rules indicated in California Consumer Privacy Act (CCPA), a similar piece of legislation inspired by GDPR, could be implemented across the entire United States, and it is surprising that this has not yet been done, as following rules similar to those encouraged by CCPA and GDPR is one strong way to make data collection more ethical.</p>
              <h4>2. Legal vs Ethical</h4>
              <p>Jim Doherty from MSRC wrote: "Actions are “legal” if they do not violate the laws or codes of the local government, state, or federal government. Actions are ‘ethical’ or ‘moral’ (I will treat the words as synonymous in this article) if they meet an individual’s personal code of conduct, which may be based on a particular social, religious, or other group norms." I agree with these words, legal protections are laws that are established by governments, and by violating these laws individual may face with consequences such as fine, imprisonment or other penalties. While ethics refers to certain rules established within social groups about what is right and what is wrong, and every person have their own vision on what is ethical. When these ethical expectations are broken  people may be judged by others whose moral standarts does not match, even if no laws were violated.</p>
              <h4>3. Data Analytic Standards</h4>
              <p>According to Rosnow and Rosenthal, working with people’s data is protected by research standards such as informed consent, confidentiality, risk–benefit evaluation, and respect for participants’ dignity and autonomy. Researchers must minimize harm, clearly explain the purpose of the study, and allow participants to withdraw at any time, while Institutional Review Boards review studies to ensure ethical compliance. Academic research usually focuses more on transparency, public accountability, and scientific contribution, while institutional or corporate research may prioritize business goals, proprietary data, or profit, which can sometimes reduce openness about methods or results even though ethical rules may still apply.</p>
              <h4>4. Research Approaches</h4>
              <p>According to Rosnow and Rosenthal (p. 49), the five data analytic standards for quantitative methods are that results should be transparent, informative, precise, accurate, and grounded in appropriate methodology. The standard I find most important is transparency, because research findings and statistical results should be presented clearly and openly so that readers understand how conclusions were reached. Transparency also helps others evaluate the reliability of the study and supports trust in research, which connects to my earlier point about wanting to know how data is used and handled.</p>
              <h4> 5. Five data analytic standards</h4>
              <p> According to Rosnow and Rosenthal (p. 49), the five data analytic standards for quantitative methods are that results should be transparent, informative, precise, accurate, and grounded in appropriate methodology. The standard I find most important is transparency, because research findings and statistical results should be presented clearly and openly so that readers understand how conclusions were reached. Transparency also helps others evaluate the reliability of the study and supports trust in research, which connects to my earlier point about wanting to know how data is used and handled.</p>
              <h4>6. Qualitative vs Quantitative</h4>
              <p>Qualitative research is mostly inductive and focuses on meanings, experiences, and interpretation, while quantitative research is more deductive and focuses on testing hypotheses with numerical data. Because qualitative data are complex and interpretive, researchers must explain their analytic process clearly and reflect on their own role in shaping interpretations rather than treating analysis as a neutral procedure. </p>
              
            </Section>

            <Section id="week5" title="Week 5" subtitle="Research Ethics and Academic Integrity" sectionRef={sectionRefs.week5}>
              <h4>1. Research Fraud</h4>
              <p>The most concerning practice is research fraud (fabrication and falsification). The article explains that this means inventing or manipulating data and presenting it as real results. This is serious because it damages scientific integrity and can mislead other researchers, institutions, and the public. False data may lead to incorrect conclusions, wasted resources, and harmful decisions based on inaccurate evidence. Unlike smaller mistakes, fraud directly destroys trust in research and the credibility of the author and institution.</p>
              <h4>2. Informed Consent</h4>
              <p>The most important practice is obtaining informed consent from participants. The article states that participants must voluntarily agree to take part and understand the research. This protects their autonomy and rights. Without consent, participants could be exposed to harm or uncomfortable situations without choice. Informed consent also ensures transparency and fairness, making sure people know what they are agreeing to and that they can withdraw if they want</p>
              <h4>3. Honest Reporting</h4>
              <p>The most important practice is never falsifying, fabricating, or manipulating data. Honest reporting is essential because scientific writing must reflect real findings. If data are changed or invented, the research becomes unreliable and misleading. Accurate data allow others to evaluate, replicate, and trust the study. The article emphasizes honesty and integrity as core principles of ethical scientific writing</p>
              <h4>4. Plagiarism</h4>
              <p>One type is direct plagiarism. This happens when someone copies sentences or whole parts of another author’s work and presents them as their own without quotation or citation. The article explains that this is academic dishonesty and can lead to serious punishment.
  My example: A student copies paragraphs from a published medical article into their research report and submits it without references, pretending they wrote it themselves.</p>
            
            </Section>

            <Section id="week6" title="Week 6" subtitle="Digital Preservation and Curation" sectionRef={sectionRefs.week6}>
              <h4>1. Preservation Planning</h4>
              <p>Preservation means protecting digital files so they stay usable and readable over time. Because software and formats change, data can become unreadable if not managed. Section 7.1 explains that preservation planning prepares for those changes by setting policies and practical steps to keep data usable. It involves planning for format obsolescence, storage failures, staffing, and tools so that data remains accessible and reusable in the future (Johnston, 2017).</p>
              <h4>2. Format Standardization</h4>
              <p>One strategy from Johnston is format standardization, where digital files are converted into a common, stable format to support long-term access (Johnston, 2017). Standard formats are usually open or widely supported, making future use more likely. For example, preservation best practices recommend choosing formats that are non-proprietary and widely supported so they will still be readable in many years (National Video Centre, 2024). Standardization helps digital collections avoid problems if software for old formats becomes unavailable, and it also makes data easier to share across different systems. This is why many libraries and archives prefer open, well-documented formats that can be validated and migrated in the future.</p>
              <h4>3. Monitoring Data Reuse</h4>
              <p>Someone needs to monitor data reuse so we can see how valuable the data is over time. Tracking things like downloads, citations, and requests shows if data is still useful. If data is frequently reused, it shows impact and importance. It also helps repositories decide whether to update, keep, or remove the data.</p>
              <h4>4. When Curation Stops</h4>
              <p>Data curation stops when data is no longer useful, becomes obsolete, or when policies or funding require it. Staff will examine usage metrics to decide. Even if data is removed, the record (metadata) should remain so people know it existed and why it was removed. Curation planning also prepares for situations where a repository might close so data can be transferred elsewhere (Johnston, 2017).</p>
              <h4>5. Data Wiping</h4>
              <p>Data wiping means overwriting information on a storage device so it cannot be recovered. It is chosen because deleting files normally doesn’t erase them completely. Wiping ensures data cannot be restored with recovery tools.</p>
              <h4>6. Right to be Forgotten</h4>
              <p>The “right to be forgotten” means people can request personal data deletion. This matters because preservation aims to keep data long-term, but privacy rights may require deletion, creating a balance between access and control.</p>
              
            </Section>

            <Section id="references" title="References" subtitle="Sources Cited" sectionRef={sectionRefs.references}>
              <p>Koltay, T. (2020). Quality of Open Research Data: Values, Convergences and Governance. Information, 11(4), 175. https://doi.org/10.3390/info11040175</p>
              <p>Van den Broeck, J., Argeseanu Cunningham, S., Eeckels, R., & Herbst, K. (2005). Data Cleaning: Detecting, Diagnosing, and Editing Data Abnormalities. PLoS Medicine, 2(10), e267. https://doi.org/10.1371/journal.pmed.0020267 </p>
              <p>Alby, T. (2023). Ethical Handling of Data and Algorithms. Data Science in Practice, 261–272. https://doi.org/10.1201/9781003426363-11</p>
              <p>Mayan, M. J. (2023). Data analysis. In Essentials of qualitative inquiry (Chapter 8). Routledge. https://doi-org.ezproxy3.library.arizona.edu/10.4324/b23331</p>
              <p>Rosnow, R. L., & Rosenthal, R. (2011). Ethical principles in data analysis: An overview. In A. T. Panter (Ed.), Handbook of ethics in quantitative methodology (pp. 37–58). https://d2l.arizona.edu/d2l/le/content/1718921/viewContent/20041472/View</p>
              <p>Gross, S. (2024, July 9). MRSC - The Distinction between “Legal” and “Ethical” Behavior. Mrsc.org. https://mrsc.org/stay-informed/mrsc-insight/july-2024/legal-v-ethical</p>
              <p>Warsy, A.S. & Warsy, I.A. (2019). Publish Ethically or Perish. Journal of Nature and Science of Medicine 2(4), 186-195. https://journals.lww.com/jnsm/fulltext/2019/02040/publish_ethically_or_perish.2.aspx & https://doi.org/10.4103/JNSM.JNSM_17_19</p>
              <p>Johnston, L. R. (2017). Curating research data. Association Of College And Research Libraries, A Division Of The American Library Association.</p>
              <p>(2025, September 28). 12 Digital Preservation Best Practices, Standards & Formats | National Video Centre. National Video Centre. https://www.nationalvideo.com.au/digital-preservation-best-practices</p>
            </Section>

          </main>
        </div>
      
    </div>
  );
}

export default App;