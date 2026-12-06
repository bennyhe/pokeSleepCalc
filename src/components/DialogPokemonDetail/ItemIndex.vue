<script setup>
import CptDialog from '../Dialog/DialogIndex.vue'
import CptAvatar from '../CptAvatar/ItemIndex.vue'
import CptSleepStyle from '../CptSleepStyle/SleepItem.vue'
import { SPO38000 } from '../../config/spo.js'
import { pokedex } from '../../config/pokedex.js'
import { gameMap, SHINY_LOCK_POKEMONS } from '../../config/game.js'
import { getTargetPokemonsSleeps, getUnLockSleeps } from '../../utils/sleep.js'
import {
  getNum,
  getStageLevelPicId,
  extractPrefix
} from '../../utils/index.js'

const props = defineProps({
  curDialogPokeId: {
    type: [String, Number]
  },
  isShow: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const fnGetCount = curDialogPokeId => {
  if (curDialogPokeId === 132) {
    return 13
  } else if ([380, 381, 150].includes(curDialogPokeId)) {
    return 5
  }
  return 4
}

const gameMapNew = JSON.parse(JSON.stringify(gameMap))
gameMapNew.forEach(gitem => {
  // console.log(gitem.levelList[0].sleepStyles)
  gitem.levelList[0].sleepStyles.push('491-id-1')
  gitem.levelList[0].sleepStyles.push('491-id-2')
  gitem.levelList[0].sleepStyles.push('491-id-3')
  gitem.levelList[0].sleepStyles.push('151-id-1')
  gitem.levelList[0].sleepStyles.push('151-id-2')
  gitem.levelList[0].sleepStyles.push('151-id-3')
})
</script>
<template>
  <CptDialog :isShow="isShow" @close="$emit('close')">
    <div class="dialog-pokedex-detail" v-if="curDialogPokeId">
      <h3>
        #{{ curDialogPokeId }} {{ $t(`POKEMON_NAME.${curDialogPokeId}`) }}
        <div
          class="i i-sleeptype"
          :class="`i i-sleeptype--${pokedex[curDialogPokeId].sleepType}`"
        >
          {{ $t(`SLEEP_TYPES.${pokedex[curDialogPokeId].sleepType}`) }}
        </div>
      </h3>
      <div>
        <CptAvatar :pokeId="curDialogPokeId" size="large" />
        <CptAvatar
          :pokeId="curDialogPokeId"
          size="large"
          isShiny
          v-if="!SHINY_LOCK_POKEMONS.includes(curDialogPokeId)"
        />
        <div>
          <div
            class="cpt-pokemon__pic"
            style="display: inline-block; width: 120px; height: 120px"
          >
            <img
              v-lazy="`${IMG_PATH}portrait/${extractPrefix(curDialogPokeId)}.png`"
              :alt="$t(`POKEMON_NAME.${curDialogPokeId}`)"
              style="width: 100%"
            />
          </div>
          <div
            class="cpt-pokemon__pic"
            style="display: inline-block; width: 120px; height: 120px"
            v-if="!SHINY_LOCK_POKEMONS.includes(curDialogPokeId)"
          >
            <img
              v-lazy="
                `${IMG_PATH}portrait/shiny/${extractPrefix(curDialogPokeId)}.png`
              "
              :alt="$t(`POKEMON_NAME.${curDialogPokeId}`)"
              style="width: 100%"
            />
          </div>
        </div>
      </div>
      <div class="poke-tb poke-tb--xscorll">
        <template v-for="fKey in fnGetCount(curDialogPokeId)" :key="fKey">
          <template
            v-if="
              getTargetPokemonsSleeps(
                `${extractPrefix(curDialogPokeId)}-id-${fKey}`
              ).id
            "
          >
            <div class="poke-tb__item">
              <CptSleepStyle
                :showCptPoke="false"
                :sleepItem="
                  getTargetPokemonsSleeps(
                    `${extractPrefix(curDialogPokeId)}-id-${fKey}`
                  )
                "
                :showKey="['sleepType']"
              >
                <p
                  v-if="
                    getTargetPokemonsSleeps(
                      `${extractPrefix(curDialogPokeId)}-id-${fKey}`
                    ).spoId
                  "
                >
                  ID: #{{
                    getTargetPokemonsSleeps(
                      `${extractPrefix(curDialogPokeId)}-id-${fKey}`
                    ).spoId
                  }}
                </p>
                <p v-if="[380, 381, 150].includes(curDialogPokeId) && fKey > 3">{{ $t('OPTIONS.timelimit') }}</p>
                <p
                  v-else-if="
                    getTargetPokemonsSleeps(
                      `${extractPrefix(curDialogPokeId)}-id-${fKey}`
                    ).spo
                  "
                >
                  SPO:
                  {{
                    getTargetPokemonsSleeps(
                      `${extractPrefix(curDialogPokeId)}-id-${fKey}`
                    ).spo
                  }}
                </p>
                <p>
                  SPO_N:
                  {{
                    getTargetPokemonsSleeps(
                      `${extractPrefix(curDialogPokeId)}-id-${fKey}`
                    ).spo_n
                  }}
                </p>
                <p
                  style="color: #d1813a"
                  v-if="
                    getTargetPokemonsSleeps(
                      `${extractPrefix(curDialogPokeId)}-id-${fKey}`
                    ).spo && (!([380, 381, 150].includes(curDialogPokeId) && fKey > 3))
                  "
                >
                  {{
                    getNum(
                      getTargetPokemonsSleeps(
                        `${extractPrefix(curDialogPokeId)}-id-${fKey}`
                      ).spo * SPO38000
                    )
                  }}
                </p>
                <ul class="cpt-select-list">
                  <template
                    v-for="mapItem in gameMapNew"
                    :key="mapItem.id"
                  >
                    <template
                      v-for="sleepsItem in getUnLockSleeps(
                        mapItem.id,
                        mapItem.levelList,
                        34
                      ).allUnlockSleepsList"
                    >
                      <template
                        v-if="
                          `${extractPrefix(curDialogPokeId)}-id-${fKey}` ===
                          sleepsItem.id
                        "
                      >
                        <li
                          class="fz12"
                          :key="sleepsItem.id"
                          v-if="
                            mapItem.id === 'greenex' &&
                            getTargetPokemonsSleeps(
                              `${extractPrefix(curDialogPokeId)}-id-${fKey}`,
                              mapItem.id
                            ).spo
                          "
                        >
                          <p
                            v-if="
                              getTargetPokemonsSleeps(
                                `${extractPrefix(curDialogPokeId)}-id-${fKey}`,
                                mapItem.id
                              ).spo
                            "
                          >
                            SPO:
                            {{
                              getTargetPokemonsSleeps(
                                `${extractPrefix(curDialogPokeId)}-id-${fKey}`,
                                mapItem.id
                              ).spo
                            }}
                          </p>
                          <p
                            style="color: #d1813a"
                            v-if="
                              getTargetPokemonsSleeps(
                                `${extractPrefix(curDialogPokeId)}-id-${fKey}`,
                                mapItem.id
                              ).spo
                            "
                          >
                            {{
                              getNum(
                                getTargetPokemonsSleeps(
                                  `${extractPrefix(
                                    curDialogPokeId
                                  )}-id-${fKey}`,
                                  mapItem.id
                                ).spo * SPO38000
                              )
                            }}
                          </p>
                        </li>
                        <li
                          class="cpt-select-list__item cur"
                          :key="sleepsItem.id"
                        >
                          <div class="cpt-select-list__name">
                            {{ $t(`ILAND.${mapItem.id}`) }}
                            <p>
                              <img
                                class="icon"
                                v-lazy="
                                  `${IMG_PATH}ui/${getStageLevelPicId(
                                    mapItem.levelList[sleepsItem.unLockLevel]
                                      .name
                                  )}.png`
                                "
                              />{{
                                $t(
                                  `LEVEL_TITLE.${
                                    mapItem.levelList[sleepsItem.unLockLevel]
                                      .nameId
                                  }`
                                )
                              }}{{
                                mapItem.levelList[sleepsItem.unLockLevel]
                                  .nameIndex
                              }}
                            </p>
                          </div>
                          <img
                            v-if="mapItem.pic"
                            class="cpt-select-list__bg"
                            v-lazy="`${IMG_PATH}ui/${mapItem.pic}.png`"
                            :alt="mapItem.name"
                          />
                        </li>
                      </template>
                    </template>
                  </template>
                </ul>
              </CptSleepStyle>
            </div>
          </template>
        </template>
      </div>
    </div>
  </CptDialog>
</template>