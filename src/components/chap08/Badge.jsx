import styled from "styled-components";

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  padding: 0.25rem 0.75rem;
  font-size: 0.75em;
  font-weight: 600;

  ${(props) =>
    props.$variant === "danger"
      ? "background-color: #fee2e2; color: #991b1b"
      : "background-color: #e0f2fe; color: #075985;"}
`;
