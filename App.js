import React, { useState } from 'react';
import RenderHtml from 'react-native-render-html';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  useWindowDimensions,
} from 'react-native';

const stories = [
  { name: 'Snoopy', emoji: '🐶', active: true },
  { name: 'Charlie', emoji: '🧒', active: true },
  { name: 'Lucy', emoji: '👧', active: false },
  { name: 'Linus', emoji: '🧸', active: true },
  { name: 'Woodstock', emoji: '🐦', active: false },
  { name: 'Peppermint', emoji: '🍬', active: true },
];

const initialPosts = [
  {
    id: 'snoopy',
    username: 'snoopy.official',
    location: 'Dog House, USA',
    avatar: '🐶',
    image: '🌙',
    imageBackground: '#17233f',
    likes: 1243,
    caption: 'Staring at the moon again. 🌙 #snoopylife',
    comments: 88,
    time: '2h ago',
    liked: false,
  },
  {
    id: 'woodstock',
    username: 'woodstock',
    location: 'The Nest',
    avatar: '🐦',
    image: '🌻',
    imageBackground: '#f8e9a9',
    likes: 892,
    caption: 'Sunflowers > everything 🌻',
    comments: 42,
    time: '5h ago',
    liked: true,
  },
  {
    id: 'charlie',
    username: 'charlie.brown',
    location: 'Baseball Field',
    avatar: '🧒',
    image: '⚾',
    imageBackground: '#dce9f4',
    likes: 561,
    caption: 'Good grief... lost again. ⚾',
    comments: 21,
    time: '8h ago',
    liked: false,
  },
];

function IconButton({ label, onPress, style, textStyle }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={8}
      style={[styles.iconButton, style]}
    >
      <Text style={[styles.icon, textStyle]}>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [activeTab, setActiveTab] = useState('Home');

  const toggleLike = (postId) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  };

  const formatLikes = (count) => count.toLocaleString('en-US');

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.topbar}>
        <Text style={styles.logo}>Snoopagram</Text>
        <View style={styles.topIcons}>
          <IconButton label="♡" onPress={() => setActiveTab('Activity')} />
          <IconButton label="▢" onPress={() => setActiveTab('Messages')} />
        </View>
      </View>

      <ScrollView
        style={styles.feed}
        contentContainerStyle={styles.feedContent}
        showsVerticalScrollIndicator={false}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.stories}
        >
          {stories.map((story) => (
            <Pressable
              key={story.name}
              accessibilityRole="button"
              accessibilityLabel={story.name + ' story'}
              style={styles.story}
            >
              <View style={[styles.storyRing, story.active && styles.activeRing]}>
                <View style={styles.storyAvatar}>
                  <Text style={styles.storyEmoji}>{story.emoji}</Text>
                </View>
              </View>
              <Text numberOfLines={1} style={styles.storyName}>{story.name}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.card}>
          <Text style={styles.cardText}>Welcome to Snoopagram 🐶</Text>
        </View>
        <View style={styles.htmlMessage}>
          <RenderHtml
            contentWidth={width - 56}
            source={{ html: '<p style="color: #FFD93D;">Hello Snoopy!</p>' }}
          />
        </View>

        {posts.map((post) => (
          <View key={post.id} style={styles.post}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarEmoji}>{post.avatar}</Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.username}>{post.username}</Text>
                <Text style={styles.location}>{post.location}</Text>
              </View>
              <IconButton label="•••" onPress={() => {}} />
            </View>

            <View style={[styles.postImage, { backgroundColor: post.imageBackground }]}>
              <Text style={styles.postImageEmoji}>{post.image}</Text>
            </View>

            <View style={styles.postActions}>
              <IconButton
                label={post.liked ? '♥' : '♡'}
                onPress={() => toggleLike(post.id)}
                textStyle={post.liked ? styles.likedIcon : undefined}
              />
              <IconButton label="○" onPress={() => {}} />
              <IconButton label="➤" onPress={() => {}} />
              <View style={styles.actionSpacer} />
              <IconButton label="♧" onPress={() => {}} />
            </View>

            <View style={styles.postBody}>
              <Text style={styles.likes}>{formatLikes(post.likes)} likes</Text>
              <Text style={styles.caption}>
                <Text style={styles.username}>{post.username}</Text>
                {' '}{post.caption}
              </Text>
              <Pressable accessibilityRole="button">
                <Text style={styles.comments}>View all {post.comments} comments</Text>
              </Pressable>
              <Text style={styles.time}>{post.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomNav}>
        {[
          { name: 'Home', icon: '⌂' },
          { name: 'Search', icon: '⌕' },
          { name: 'Create', icon: '⊕' },
          { name: 'Activity', icon: '♡' },
          { name: 'Profile', icon: '☺' },
        ].map((tab) => (
          <Pressable
            key={tab.name}
            accessibilityRole="button"
            accessibilityLabel={tab.name}
            onPress={() => setActiveTab(tab.name)}
            style={styles.navItem}
          >
            <Text style={[styles.navIcon, activeTab === tab.name && styles.activeNavIcon]}>
              {tab.icon}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  topbar: {
    height: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E8E8E8',
  },
  logo: { fontSize: 27, fontWeight: '800', letterSpacing: -1, color: '#171717' },
  topIcons: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  iconButton: { minWidth: 30, minHeight: 34, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 29, color: '#171717', lineHeight: 34 },
  feed: { flex: 1 },
  feedContent: { paddingBottom: 12 },
  stories: { paddingHorizontal: 12, paddingVertical: 15, gap: 15 },
  story: { width: 66, alignItems: 'center' },
  storyRing: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 2,
    borderColor: '#D6D6D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeRing: { borderColor: '#D62976' },
  storyAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F1F1F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyEmoji: { fontSize: 29 },
  storyName: { marginTop: 5, color: '#262626', fontSize: 11, maxWidth: 66 },
  card: {
    backgroundColor: '#ffd93d',
    padding: 20,
    borderRadius: 12,
    marginHorizontal: 14,
    marginTop: 12,
    marginBottom: 8,
  },
  cardText: { color: '#1a1a1a', fontSize: 16, fontWeight: '700' },
  htmlMessage: { paddingHorizontal: 14, paddingVertical: 4 },
  post: { marginBottom: 18 },
  postHeader: {
    height: 58,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 23 },
  userInfo: { flex: 1, marginLeft: 10 },
  username: { color: '#171717', fontSize: 13, fontWeight: '700' },
  location: { color: '#555555', fontSize: 11, marginTop: 2 },
  postImage: { height: 340, alignItems: 'center', justifyContent: 'center' },
  postImageEmoji: { fontSize: 112 },
  postActions: {
    height: 46,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  actionSpacer: { flex: 1 },
  likedIcon: { color: '#E1306C' },
  postBody: { paddingHorizontal: 14 },
  likes: { color: '#171717', fontWeight: '700', fontSize: 12, marginBottom: 6 },
  caption: { color: '#222222', fontSize: 12, lineHeight: 18 },
  comments: { color: '#8E8E8E', fontSize: 12, marginTop: 5 },
  time: { color: '#8E8E8E', fontSize: 9, marginTop: 7, textTransform: 'uppercase' },
  bottomNav: {
    height: 54,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E8E8E8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', height: '100%' },
  navIcon: { fontSize: 27, color: '#222222' },
  activeNavIcon: { color: '#111111', fontWeight: '800' },
});
