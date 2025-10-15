import { useMemo } from "react";

import { Table } from "antd";
import { Radio } from "antd/lib";
import lgZoom from "lightgallery/plugins/zoom";
import LightGallery from "lightgallery/react";

import { Separator } from "../../atoms/Separator";
import { SetupItem } from "../../molecules/SetupItem";
import {
  TemperatureSwitcher,
  LengthSwitcher,
  TdsSwitcher,
  VolumeUnitSwitcher,
} from "../../molecules/UnitSwitchers";

import { ChartLine } from "./ChartLine";
import styles from "./WeekView.module.scss";

import type { INote, INutrientItem } from "@/interfaces";

import co2IconSrc from "@/assets/diarySetup/co2.svg";
import heightIconSrc from "@/assets/diarySetup/height.svg";
import humidityIconSrc from "@/assets/diarySetup/humidity.svg";
import lampDistanceIconSrc from "@/assets/diarySetup/lamp_distance.svg";
import orderIconSrc from "@/assets/diarySetup/order.svg";
import phIconSrc from "@/assets/diarySetup/ph.svg";
import potSizeIconSrc from "@/assets/diarySetup/pot_size.svg";
import scheduleIconSrc from "@/assets/diarySetup/schedule.svg";
import smellLevelIconSrc from "@/assets/diarySetup/smell_level.svg";
import solutionTemperatureIconSrc from "@/assets/diarySetup/solution_temperature.svg";
import substrateTemperatureIconSrc from "@/assets/diarySetup/substrate_temperature.svg";
import tdsIconSrc from "@/assets/diarySetup/tds.svg";
import temperatureIconSrc from "@/assets/diarySetup/temperature.svg";
import nightTemperatureIconSrc from "@/assets/diarySetup/temperature_night.svg";
import wateringVolumeIconSrc from "@/assets/diarySetup/watering_volume.svg";
import { periodTranslations } from "@/constants";
import { ELengthUnit, ETdsUnit, ETemperatureUnit, EVolumeUnit } from "@/enums";
import {
  useLengthUnit,
  useTemperatureUnit,
  useTdsUnit,
  useVolumeUnit,
  useNutritionVolumeUnit,
} from "@/hooks";
import { brandsService } from "@/services";
import {
  transformTemperatureUnits,
  transformVolume,
  transformLength,
  transformTds,
} from "@/utils";



interface IWeekViewProps {
  // activeWeek: IWeek;
  activeNote: INote;
}

const getSmellLevelTitle = (smellLevel: "0" | "1" | "2") => {
  if (smellLevel === "0") {
    return "Слабый";
  }

  if (smellLevel === "2") {
    return "Сильный";
  }

  return "Нормальный";
};

const options = [
  { label: "мл/л", value: EVolumeUnit.L },
  { label: "мл/галлон", value: EVolumeUnit.G },
];

const calcChartPercents = (
  nutrients: INutrientItem[],
  nutrient: INutrientItem
) => {
  const summaryAmount = nutrients.reduce((acc, cur) => cur.volume + acc, 0);
  const currentAmount = nutrient.volume;

  return (100 / summaryAmount) * currentAmount;
};

const getAvatar = (brand_id: string) => {
  return brandsService.getBrandAvatar(brand_id);
};

export const WeekView: React.FC<IWeekViewProps> = ({ activeNote }) => {
  const { volumeUnit } = useVolumeUnit();
  const { nutritionVolumeUnit, setNutritionVolumeUnit } =
    useNutritionVolumeUnit();
  const { temperatureUnit } = useTemperatureUnit();
  const { lengthUnit } = useLengthUnit();
  const { tdsUnit } = useTdsUnit();
  // const { questionVal, isLoading, setQuestionVal, sendMessage } =
  //   useQuestionInput();
  // const diarylikes = useDiaryLikes(activeWeek);

  const dataTable = useMemo(
    () =>
      activeNote?.nutrients?.map((nutrient, index) => {
        return {
          key: index + "",
          name: nutrient.name,
          // avatar: getAvatar(nutrient.brand_id),
          // name: 'nutrient title',
          // avatar: nutrient.avatar,
          // name: nutrient.title,
          // chart: calcChartPercents(activeNote.nutrients, nutrient),
          // amount: {
          //   ...nutrient.amount,
          //   val:
          //     nutritionVolumeUnit === EVolumeUnit.L &&
          //     nutrient.amount.unit === nutritionVolumeUnit
          //       ? nutrient.amount.val
          //       : transformVolume(nutrient.amount.val, EVolumeUnit.G),
          // },
        };
      }) || [],
    [nutritionVolumeUnit]
  );

  return (
    <div>
      <Separator className={styles.separator}>Фото и Видео</Separator>

      <div className={styles.galleryWrapper}>
        <LightGallery
          plugins={[lgZoom]}
          elementClassNames={styles.galleryContainer}
        >
          <div
            className={styles.galleryItem}
            data-lg-size="1400-1400"
            data-src="https://images.unsplash.com/photo-1581894158358-5ecd2c518883?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1406&q=80"
          >
            <img
              className="img-responsive"
              src="https://images.unsplash.com/photo-1581894158358-5ecd2c518883?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=240&q=80"
            />
          </div>
          <div
            className={styles.galleryItem}
            data-lg-size="1400-1400"
            data-src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80"
          >
            <img
              className="img-responsive"
              src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80"
            />
          </div>
          <div
            className={styles.galleryItem}
            data-lg-size="1400-1400"
            data-src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80"
          >
            <img
              className="img-responsive"
              src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80"
            />
          </div>
          <div
            className={styles.galleryItem}
            data-lg-size="1400-1400"
            data-src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80"
          >
            <img
              className="img-responsive"
              src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80"
            />
          </div>
          <div
            className={styles.galleryItem}
            data-lg-size="1400-1400"
            data-src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80"
          >
            <img
              className="img-responsive"
              src="https://images.unsplash.com/photo-1544550285-f813152fb2fd?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=1400&q=80"
            />
          </div>
        </LightGallery>
      </div>

      <Separator className={styles.separator}>Условия Выращивания</Separator>

      <div className={styles.weekSetup}>
        <div className={styles.setupItem}>
          <SetupItem
            iconSrc={orderIconSrc}
            title={`Неделя ${activeNote.status.week}`}
            description={periodTranslations[activeNote.status.period]}
          />
        </div>
        {activeNote.status.height && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={heightIconSrc}
              title={String(
                activeNote.status.height.unit === ELengthUnit.CM &&
                  lengthUnit === ELengthUnit.CM
                  ? activeNote.status.height.value
                  : transformLength(
                      activeNote.status.height.value,
                      ELengthUnit.INCH
                    )
              )}
              description="Рост"
              controller={<LengthSwitcher />}
            />
          </div>
        )}
        {activeNote.status.lightSchedule && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={scheduleIconSrc}
              title={activeNote.status.lightSchedule + ""}
              description="Световое расписание"
            />
          </div>
        )}
        {activeNote.status.temp && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={temperatureIconSrc}
              title={String(
                activeNote.status.temp.unit === ETemperatureUnit.C &&
                  temperatureUnit === ETemperatureUnit.C
                  ? activeNote.status.temp.value
                  : transformTemperatureUnits(
                      activeNote.status.temp.value,
                      ETemperatureUnit.F
                    )
              )}
              controller={<TemperatureSwitcher />}
              description="Дневная температура воздуха"
            />
          </div>
        )}
        {activeNote.status.temp && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={phIconSrc}
              title={activeNote.status.pH + ""}
              description="pH"
            />
          </div>
        )}
        {activeNote.status.smell && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={smellLevelIconSrc}
              title={getSmellLevelTitle(activeNote.status.smell)}
              description="Запах"
            />
          </div>
        )}
        {activeNote.status.tds && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={tdsIconSrc}
              title={String(
                activeNote.status.tds.unit === ETdsUnit.PPM &&
                  tdsUnit === ETdsUnit.PPM
                  ? activeNote.status.tds.value
                  : transformTds(activeNote.status.tds.value, ETdsUnit.PPM)
              )}
              controller={<TdsSwitcher />}
              description="TDS"
            />
          </div>
        )}
        {activeNote.status.humidity && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={humidityIconSrc}
              title={activeNote.status.humidity + "%"}
              description="Влажность воздуха"
            />
          </div>
        )}
        {activeNote.status.solutionTemp && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={solutionTemperatureIconSrc}
              title={String(
                activeNote.status.solutionTemp.unit === ETemperatureUnit.C &&
                  temperatureUnit === ETemperatureUnit.C
                  ? activeNote.status.solutionTemp.value
                  : transformTemperatureUnits(
                      activeNote.status.solutionTemp.value,
                      ETemperatureUnit.F
                    )
              )}
              controller={<TemperatureSwitcher />}
              description="Температура раствора"
            />
          </div>
        )}
        {activeNote.status.substrateTemp && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={substrateTemperatureIconSrc}
              title={String(
                activeNote.status.substrateTemp?.unit === ETemperatureUnit.C &&
                  temperatureUnit === ETemperatureUnit.C
                  ? activeNote.status.substrateTemp.value
                  : transformTemperatureUnits(
                      activeNote.status.substrateTemp.value,
                      ETemperatureUnit.F
                    )
              )}
              controller={<TemperatureSwitcher />}
              description="Температура субстрата"
            />
          </div>
        )}
        {activeNote.status.nightAirTemp && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={nightTemperatureIconSrc}
              title={String(
                activeNote.status.nightAirTemp.unit === ETemperatureUnit.C &&
                  temperatureUnit === ETemperatureUnit.C
                  ? activeNote.status.nightAirTemp.value
                  : transformTemperatureUnits(
                      activeNote.status.nightAirTemp.value,
                      ETemperatureUnit.F
                    )
              )}
              controller={<TemperatureSwitcher />}
              description="Ночная температура воздуха"
            />
          </div>
        )}
        {activeNote.status.potSize && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={potSizeIconSrc}
              title={String(
                activeNote.status.potSize.unit === EVolumeUnit.L &&
                  volumeUnit === EVolumeUnit.L
                  ? activeNote.status.potSize.value
                  : transformVolume(
                      activeNote.status.potSize.value,
                      EVolumeUnit.GAL
                    )
              )}
              controller={<VolumeUnitSwitcher />}
              description="Размер горшка"
            />
          </div>
        )}
        {activeNote.status.volume && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={wateringVolumeIconSrc}
              title={String(
                activeNote.status.volume.unit === EVolumeUnit.L &&
                  volumeUnit === EVolumeUnit.L
                  ? activeNote.status.volume.value
                  : transformVolume(
                      activeNote.status.volume.value,
                      EVolumeUnit.GAL
                    )
              )}
              controller={<VolumeUnitSwitcher />}
              description="Объем полива на 1 куст за сутки"
            />
          </div>
        )}
        {activeNote.status.lampDistance?.value && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={lampDistanceIconSrc}
              title={String(
                activeNote.status.lampDistance.unit === ELengthUnit.CM &&
                  lengthUnit === ELengthUnit.CM
                  ? activeNote.status.lampDistance.value
                  : transformLength(
                      activeNote.status.lampDistance.value,
                      ELengthUnit.CM
                    )
              )}
              controller={<LengthSwitcher />}
              description="Расстояние от лампы до куста"
            />
          </div>
        )}
        {activeNote.status.co2 && (
          <div className={styles.setupItem}>
            <SetupItem
              iconSrc={co2IconSrc}
              title={activeNote.status.co2 + ""}
              description="Уровень СО2"
            />
          </div>
        )}
      </div>

      <Separator className={styles.separator}>Удобрения</Separator>

      <div>
        <div className={styles.solutionSwitcher}>
          <Radio.Group
            options={options}
            value={nutritionVolumeUnit}
            onChange={(e) => {
              e.preventDefault();
              setNutritionVolumeUnit(e.target.value);
            }}
            size="small"
            optionType="button"
            buttonStyle="solid"
          />
        </div>

        <Table
          showHeader={false}
          dataSource={dataTable}
          pagination={false}
          size="small"
        >
          <Table.Column
            key="avatar"
            className={styles.avatarCell}
            render={async ({ avatar }) => {
              const avatarSrc = await avatar;

              return (
                <div className={styles.nutrientAvatarContainer}>
                  <img src={avatarSrc} alt="" />
                </div>
              );
            }}
          />
          <Table.Column
            className={styles.titleCell}
            dataIndex="name"
            key="name"
          />
          <Table.Column
            dataIndex="chart"
            key="chart"
            render={(chart) => <ChartLine percents={chart} />}
          />
          <Table.Column
            className={styles.amountCell}
            dataIndex="amount"
            key="amount"
            render={(amount) => {
              return (
                <div>
                  {amount.val}
                  {volumeUnit === EVolumeUnit.L ? "мл/л" : "мл/гал"}
                </div>
              );
            }}
          />
        </Table>
      </div>

      <Separator className={styles.separator}>Использованные техники</Separator>
      <div className={styles.trainingsContainer}>
        {/* {activeWeek.trainings.map((trainingItem) => (
          <div key={trainingItem} className={styles.trainingItem}>
            <TrainingItem
              trainingType={trainingItem as ETrainingType}
              subTitle="Техника"
            />
          </div>
        ))} */}
      </div>
    </div>
  );
};
