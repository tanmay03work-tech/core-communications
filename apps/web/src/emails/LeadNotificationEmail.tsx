import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import type {LeadInput} from '@/lib/leads';

export function LeadNotificationEmail({name, email, phone, blogTitle}: LeadInput) {
  return (
    <Html>
      <Head />
      <Preview>New blog lead: {name}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Text style={eyebrow}>Core Communications</Text>
          <Heading style={heading}>New blog lead</Heading>
          <Text style={lede}>
            A reader left their details to download a guide from the blog.
          </Text>

          <Section style={card}>
            <Detail label="Name" value={name} />
            <Detail label="Email" value={email} />
            <Detail label="Phone" value={phone} />
            {blogTitle ? <Detail label="Article" value={blogTitle} /> : null}
          </Section>

        </Container>
      </Body>
    </Html>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <Section style={detailGroup}>
      <Text style={labelText}>{label}</Text>
      <Text style={valueStyle}>{value}</Text>
    </Section>
  );
}

const body = {
  backgroundColor: '#eef4f8',
  fontFamily: 'Open Sans',
  margin: 0,
  padding: '32px 16px',
};

const container = {
  backgroundColor: '#ffffff',
  border: '1px solid #dbe5ee',
  borderRadius: '24px',
  margin: '0 auto',
  maxWidth: '640px',
  padding: '36px',
};

const eyebrow = {
  color: '#3db7f2',
  fontSize: '12px',
  fontWeight: '700',
  letterSpacing: '0.14em',
  margin: '0 0 12px',
  textTransform: 'uppercase' as const,
};

const heading = {
  color: '#081931',
  fontFamily: 'Poppins',
  fontSize: '30px',
  fontWeight: '700',
  lineHeight: '1.2',
  margin: '0 0 12px',
};

const lede = {
  color: '#35516f',
  fontSize: '16px',
  lineHeight: '1.7',
  margin: '0 0 24px',
};

const card = {
  backgroundColor: '#f7fbff',
  borderRadius: '18px',
  padding: '20px',
};

const detailGroup = {
  marginBottom: '16px',
};

const labelText = {
  color: '#3d6f94',
  fontSize: '12px',
  fontWeight: '700',
  letterSpacing: '0.08em',
  margin: '0 0 4px',
  textTransform: 'uppercase' as const,
};

const valueStyle = {
  color: '#081931',
  fontSize: '16px',
  lineHeight: '1.5',
  margin: 0,
};


