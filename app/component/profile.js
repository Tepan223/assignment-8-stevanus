'use client';
import React from 'react';
import { Typography, Divider, Space, Button } from 'antd';
import styles from '../styles/profile.module.css';

const { Title, Paragraph, Text } = Typography;

const Profile = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Title>Halo, saya Stevanus Gabriel 👋</Title>
        <Paragraph>
          Seorang siswa yang bersemangat dalam dunia <b>coding</b> dan juga gemar bermain <b>basket</b>.  
          Saya senang belajar teknologi baru, membangun proyek kreatif, sekaligus menikmati permainan 
          yang melatih kerja sama tim dan disiplin.
        </Paragraph>
        <Text type="secondary" className={styles.tagline}>
          “Belajar di setiap baris kode, berjuang di setiap permainan.”
        </Text>
      </div>

      <Divider />

      <div className={styles.buttonGroup}>
        <Button type="primary">Edit</Button>
        <Button danger>Delete</Button>
        <Button ghost style={{ color: 'black' }}>Cancel</Button>
        <Button disabled>Disabled</Button>
      </div>

      <Divider />

      <div className={styles.about}>
        <Title level={4}>Tentang Saya</Title>
        <Paragraph>
          Coding adalah salah satu semangat terbesar saya. Saya suka memecahkan masalah melalui kode, 
          mencoba teknologi baru, dan membangun aplikasi yang bisa bermanfaat bagi orang lain. 
          Impian saya adalah berkembang menjadi seorang full-stack developer yang mampu membuat proyek berdampak positif.
        </Paragraph>
        <Paragraph>
          Selain coding, saya juga sangat menikmati bermain basket. 
          Permainan ini mengajarkan saya kerja sama tim, disiplin, dan ketekunan — nilai-nilai yang juga saya terapkan saat belajar dan ngoding.  
        </Paragraph>
        <Paragraph>
          Bagi saya, baik coding maupun basket adalah tentang latihan yang konsisten, terus berkembang, 
          dan mendorong diri untuk mencapai tujuan baru.
        </Paragraph>
      </div>

      <Divider />

      <div className={styles.footer}>
        <Space direction="vertical">
          <Text copyable>Email: stevanus@example.com</Text>
          <Text editable>
            “Success is the sum of small efforts, repeated day in and day out.”
          </Text>
        </Space>
      </div>
    </div>
  );
};

export default Profile;
