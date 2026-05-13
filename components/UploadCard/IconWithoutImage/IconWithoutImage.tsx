// IconWithoutImage.tsx
import React from 'react';
import { DangerIcon } from '@ds/icons/DangerIcon';
import CloudArrowIcon from '../../../icons/CloudArrowIcon';
import { UploadCardState } from '../UploadCard';
import styles from './IconWithoutImage.module.css';
import clsx from 'clsx';
import { TaskIcon } from '@/icons/TaskIcon';
import { VideoIcon } from '@ds/icons/VideoIcon';
type IconWithoutImageProps = {
  uploadCardState: UploadCardState;
};


export const IconWithoutImage: React.FC<IconWithoutImageProps> = ({ uploadCardState }) => {
const iconWithoutImage = clsx(
    styles.iconWithoutImage,
    styles[`iconWithoutImage--${uploadCardState}`]
  );

  return (
    <div className={iconWithoutImage}>
        {stateToIcon(uploadCardState)}
    </div>
  );
};

function stateToIcon(state: UploadCardState) {
  switch (state) {

    case 'default':
      return <VideoIcon size={"3.125vw"} fill='#BBB9FA'/>;
    case 'triggered':
      return <CloudArrowIcon size={"3.125vw"}/>;
    case 'active':
      return <CloudArrowIcon size={"3.125vw"}/>;
    case 'video':
      return ''
    case 'error':
      return <DangerIcon size={"3.125vw"}/>
    case 'hover':
      return <CloudArrowIcon size={"3.125vw"}/>;
    case 'disabled':
      return <VideoIcon size={"3.125vw"} fill='#BBB9FA'/>;
    default:
      return <CloudArrowIcon size={"3.125vw"} fill='#BBB9FA'/>;
  }
}
