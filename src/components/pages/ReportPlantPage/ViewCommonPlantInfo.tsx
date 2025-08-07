import React from 'react';
import {
  Input,
  Typography,
  Image,
  Divider,
  Dropdown,
  Button,
  Space,
} from 'antd';
import dayjs from 'dayjs';
import {
  BookOutlined,
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  SettingOutlined,
} from '@ant-design/icons';

import { DATE_FORMAT } from '../../../common/constants';

import { IPlant } from '../../../../interfaces/IPlant';
import {
  calcDayCount,
  getDayCountLabel,
} from '../../../common/utils/calcDayCount';
import { useAppRouter } from '../../../common/hooks';
import { usePlant } from '../../hooks/usePlant';

interface IViewCommonPlantInfoProps {
  plant?: IPlant;
}

export const ViewCommonPlantInfo: React.FC<IViewCommonPlantInfoProps> = ({
  plant,
}) => {
  const { goToViewPlantPage, switchReportPage } = useAppRouter();
  const { plantId } = usePlant();

  return (
    <div
      style={{
        width: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '10px',
        }}
      >
        <Typography.Title
          level={2}
          style={{
            fontSize: '24px',
            margin: 0,
          }}
        >
          {plant?.title}
        </Typography.Title>

        <Dropdown
          menu={{
            items: [
              {
                label: 'фывфыв',
                key: '1',
                icon: <EditOutlined />,
                onClick: () => switchReportPage(),
              },
              {
                label: 'Экспорт в JSON',
                key: '2',
                icon: <ExportOutlined />,
                //   onClick: exportPlant,
              },
              {
                label: 'Режим "По дням"',
                key: '3',
                icon: <BookOutlined />,
                onClick: () => goToViewPlantPage(),
              },
              {
                label: 'Удалить',
                key: '4',
                icon: <DeleteOutlined />,
              },
            ],
          }}
          trigger={['click']}
        >
          <Button>
            <Space>
              Настройки
              <SettingOutlined />
            </Space>
          </Button>
        </Dropdown>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '10px',
        }}
      >
        <Typography.Paragraph
          style={{
            fontSize: '16px',
            margin: 0,
          }}
        >
          {dayjs(plant?.created).format(DATE_FORMAT)}
        </Typography.Paragraph>
      </div>
      {plant?.description && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '10px',
          }}
        >
          <Input.TextArea value={plant.description} rows={8} bordered={false} />
        </div>
      )}

      {plant?.photos.length && (
        <Image.PreviewGroup>
          <div
            style={{
              display: 'flex',
            }}
          >
            {plant.photos.length &&
              plant.photos.map((photo) => (
                <div style={{ margin: '4px' }} key={photo.uid}>
                  <Image width={100} src={photo.url} />
                </div>
              ))}
          </div>
        </Image.PreviewGroup>
      )}

      <Divider />
      {plant?.notes.map((note) => {
        const dayCount = calcDayCount(plant?.created, note?.created);

        return (
          <div
            style={{
              marginBottom: '54px',
            }}
          >
            <Typography.Title
              level={5}
              style={{
                margin: '0px 0',
              }}
            >
              {getDayCountLabel(dayCount)}
              {note.title && '-' + note.title}
            </Typography.Title>

            <Typography
              style={{
                marginBottom: '8px',
              }}
            >
              {dayjs(note.created).format(DATE_FORMAT)}
            </Typography>

            <Typography.Paragraph
              style={{
                marginBottom: '8px',
                whiteSpace: 'pre-wrap',
              }}
            >
              {note.description}
            </Typography.Paragraph>
            <div>
              <Image.PreviewGroup>
                <div
                  style={{
                    display: 'flex',
                  }}
                >
                  {note.photos &&
                    note.photos.map((photo) => (
                      <div style={{ margin: '4px' }} key={photo.uid}>
                        <Image width={100} src={photo.url} />
                      </div>
                    ))}
                </div>
              </Image.PreviewGroup>
            </div>
          </div>
        );
      })}
    </div>
  );
};
