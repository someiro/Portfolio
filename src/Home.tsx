import { useState, useEffect } from "react";

import { Link } from "react-router-dom";

import { Card, CardContainer, Container, Spacer, Loading } from "./components/liminal";
import styles from "./home.module.css";

import {
  MdLink,
  MdLocationPin,
  MdAlternateEmail,
  MdAccessTime,
  MdCode,
  MdOutlineSchool,
} from "react-icons/md";

import { PiCertificateBold } from "react-icons/pi";

type CmsUser = {
  userIcon: {
    url: string;
  };
  userName: string;
  userDetail: string;
};

type CmsContent = {
  title: string;
  url?: string;
  stack?: string;
  date?: string;
};

type CmsCollection = {
  contents: CmsContent[];
};

const Home = () => {
  const [time, setTime] = useState("--:--:--");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const updateTime = () => {
      const dateObject = new Date();
      const time = new Intl.DateTimeFormat("ja-JP", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(dateObject);
      setTime(time);
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const [myName, setMyName] = useState<CmsUser | null>(null);
  const [link, setLink] = useState<CmsCollection | null>(null);
  const [sns, setSNS] = useState<CmsCollection | null>(null);
  const [project, setProject] = useState<CmsCollection | null>(null);
  const [cert, setCert] = useState<CmsCollection | null>(null);
  const avatarUrl = myName?.userIcon.url;
  const [readyAvatarUrl, setReadyAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    const getCMS = () => {
      fetch("https://some16.microcms.io/api/v1/myname", {
        method: "GET",
        headers: {
          "X-MICROCMS-API-KEY": import.meta.env.VITE_X_MICROCMS_API_KEY,
        },
      })
        .then((res) => res.json())
        .then((data) => setMyName(data));

      fetch("https://some16.microcms.io/api/v1/link", {
        method: "GET",
        headers: {
          "X-MICROCMS-API-KEY": import.meta.env.VITE_X_MICROCMS_API_KEY,
        },
      })
        .then((res) => res.json())
        .then((data) => setLink(data));

      fetch("https://some16.microcms.io/api/v1/sns", {
        method: "GET",
        headers: {
          "X-MICROCMS-API-KEY": import.meta.env.VITE_X_MICROCMS_API_KEY,
        },
      })
        .then((res) => res.json())
        .then((data) => setSNS(data));
      fetch("https://some16.microcms.io/api/v1/project", {
        method: "GET",
        headers: {
          "X-MICROCMS-API-KEY": import.meta.env.VITE_X_MICROCMS_API_KEY,
        },
      })
        .then((res) => res.json())
        .then((data) => setProject(data));
      fetch("https://some16.microcms.io/api/v1/cert", {
        method: "GET",
        headers: {
          "X-MICROCMS-API-KEY": import.meta.env.VITE_X_MICROCMS_API_KEY,
        },
      })
        .then((res) => res.json())
        .then((data) => setCert(data));
    };
    getCMS();
  }, []);

  useEffect(() => {
    if (!avatarUrl) return;

    let cancelled = false;
    const image = new Image();
    image.src = avatarUrl;
    image
      .decode()
      .then(() => {
        if (!cancelled) setReadyAvatarUrl(avatarUrl);
      })
      .catch(() => {
        if (!cancelled && image.complete && image.naturalWidth > 0) {
          setReadyAvatarUrl(avatarUrl);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [avatarUrl]);

  if (!myName || !link || !sns || !project || !cert) {
    return (
      <>
      <Container padding={true}>
        <Loading size={135} />
      </Container>
      </>
    );
  }

    return (
      <>
        <Container padding={true}>
          <img
            style={{
              borderRadius: "100px",
              visibility: readyAvatarUrl === avatarUrl ? "visible" : "hidden",
            }}
            width="135"
            height="135"
            src={avatarUrl}
            alt={myName.userName}
          />
          <Spacer size={16} />
          <h1>{myName.userName}</h1>
          <Spacer size={16} />
          <p>{myName.userDetail}</p>
        </Container>

        <Spacer size={120} />

        <Container padding={true}>
          <h1>
            <MdLocationPin />
          </h1>

          <Spacer size={25} />

          <CardContainer padding={true}>
            <Card title="Saitama, Japan" detail=" " meta=" " />
          </CardContainer>
          <Spacer size={30} />
        </Container>

        <Container padding={true}>
          <h1>
            <MdAccessTime />
          </h1>

          <Spacer size={20} />

          <CardContainer padding={true}>
            <Card title={time} detail="UTC +09:00" meta=" " />
          </CardContainer>

          <Spacer size={40} />
          <hr />
          <Spacer size={20} />
        </Container>

        <Container padding={true}>
          <h1>
            <MdLink />
          </h1>

          <Spacer size={20} />

          <CardContainer padding={true}>
            {link.contents.map((content) => {
              return (
                <a href={content.url} target="_blank" rel="noopener noreferrer">
                  <Card title={content.title} detail={content.url} meta=" " />
                </a>
              );
            })}
          </CardContainer>

          <Spacer size={40} />
          <hr />
          <Spacer size={20} />
        </Container>

        <Container padding={true}>
          <h1>
            <MdAlternateEmail />
          </h1>

          <Spacer size={25} />

          <CardContainer padding={true}>
            {sns.contents.map((content) => {
              return (
                <a href={content.url} target="_blank" rel="noopener noreferrer">
                  <Card title={content.title} detail={content.url} meta=" " />
                </a>
              );
            })}
          </CardContainer>

          <Spacer size={40} />
          <hr />
          <Spacer size={20} />
        </Container>

        <Container padding={true}>
          <h1>
            <MdCode />
          </h1>

          <Spacer size={20} />

          <CardContainer padding={true}>
            {project.contents.map((content) => {
              return (
                <>
                  <Link to={`/project/${content.title}`} state={content}>
                    <Card
                      title={content.title}
                      detail={content.stack}
                      meta=" "
                    />
                  </Link>
                </>
              );
            })}
          </CardContainer>

          <Spacer size={40} />
          <hr />
          <Spacer size={20} />
        </Container>

        <Container padding={true}>
          <h1>
            <MdOutlineSchool />
          </h1>

          <Spacer size={20} />

          <Container padding={true}>
            <div className={styles.schoolBox}>
              <Card
                title="アルスコンピュータ専門学校 情報システム科 システム開発コース"
                detail="令和10年3月 卒業見込 (令和8年4月 入学)"
                meta=" "
              />
            </div>
          </Container>
          <Spacer size={40} />
          <hr />
          <Spacer size={20} />
        </Container>

        <Container padding={true}>
          <h1>
            <PiCertificateBold />
          </h1>

          <Spacer size={20} />

          <Container padding={true}>
            <div className={styles.schoolBox}>
              {cert.contents.map((content) => {
                const date = new Date(content.date!);
                const formatted = new Intl.DateTimeFormat(
                  "ja-JP-u-ca-japanese",
                  {
                    era: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "Asia/Tokyo",
                  },
                ).format(date);

                return (
                  <>
                    <Card title={content.title} detail={formatted} meta=" " />
                    <Spacer size={20} />
                  </>
                );
              })}
            </div>
          </Container>
        </Container>
      </>
    );
   
};

export default Home;
