import { memo } from 'react'
import { View, TouchableOpacity } from 'react-native'

import Section from '../components/Section'

import { createStyle, openUrl } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import { useI18n } from '@/lang'
import Text from '@/components/common/Text'

export default memo(() => {
  const theme = useTheme()
  const t = useI18n()
  const openHomePage = () => {
    void openUrl('https://github.com/yaodihuang/LxMusic')
  }
  const openUpstreamFork = () => {
    void openUrl('https://github.com/zhangxiongwen/LxMusic')
  }
  const openUpstreamOrigin = () => {
    void openUrl('https://github.com/lyswhut/lx-music-mobile')
  }
  const openUpstreamIos = () => {
    void openUrl('https://github.com/Q-1515/lx-music-mobile/tree/ios-adaptation')
  }
  const openUpstreamDebug = () => {
    void openUrl('https://github.com/WalnutBai/lx-lxwalnut-music-mobile/tree/main-debug')
  }
  const openPrevious = () => {
    void openUrl('https://github.com/1970905901/LX-Y-Music-IOS')
  }

  const textLinkStyle = {
    ...styles.text,
    textDecorationLine: 'underline',
    color: theme['c-primary-font'],
  } as const

  return (
    <Section title={t('setting_about')} sectionId="setting_about">
      <View style={styles.part}>
        <Text style={styles.text}>
          本项目是 LX Music 的个人自用 iOS 适配构建版，基于开源社区项目定制维护。
        </Text>
      </View>
      <View style={styles.part}>
        <Text style={styles.text}>当前构建仓库：</Text>
        <TouchableOpacity onPress={openHomePage}>
          <Text style={textLinkStyle}>https://github.com/yaodihuang/LxMusic</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.part}>
        <Text style={styles.boldText}>致谢</Text>
        <Text style={styles.text}>
          本软件基于以下上游开源项目构建，在此致谢：
        </Text>
        <TouchableOpacity onPress={openUpstreamOrigin}>
          <Text style={textLinkStyle}>https://github.com/lyswhut/lx-music-mobile</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={openUpstreamFork}>
          <Text style={textLinkStyle}>https://github.com/zhangxiongwen/LxMusic</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={openPrevious}>
          <Text style={textLinkStyle}>https://github.com/1970905901/LX-Y-Music-IOS</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={openUpstreamIos}>
          <Text style={textLinkStyle}>https://github.com/Q-1515/lx-music-mobile/tree/ios-adaptation</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={openUpstreamDebug}>
          <Text style={textLinkStyle}>https://github.com/WalnutBai/lx-lxwalnut-music-mobile/tree/main-debug</Text>
        </TouchableOpacity>
      </View>
    </Section>
  )
})

const styles = createStyle({
  part: {
    marginLeft: 15,
    marginRight: 15,
    marginBottom: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  text: {
    fontSize: 14,
    textAlignVertical: 'bottom',
  },
  boldText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlignVertical: 'bottom',
  },
  throughText: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    textAlignVertical: 'bottom',
  },
  btn: {
    flexDirection: 'row',
  },
})
